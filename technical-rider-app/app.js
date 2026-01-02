document.addEventListener('DOMContentLoaded', () => {
    const bandNameInput = document.getElementById('band-name');
    const contactNameInput = document.getElementById('contact-name');
    const contactEmailInput = document.getElementById('contact-email');
    const contactPhoneInput = document.getElementById('contact-phone');
    const addInstrumentBtn = document.getElementById('add-instrument-btn');
    const instrumentsContainer = document.getElementById('instruments-container');
    const exportPdfBtn = document.getElementById('export-pdf-btn');
    const stageCanvas = document.getElementById('stage-canvas');
    const stageElementsPalette = document.getElementById('stage-elements-palette');
    const elementProperties = document.getElementById('element-properties');
    const ctx = stageCanvas.getContext('2d');

    let state = {
        bandInfo: {
            name: '',
            contactName: '',
            contactEmail: '',
            contactPhone: '',
        },
        instruments: [],
        stagePlot: [],
        nextInstrumentId: 0,
        nextChannelId: 0,
        nextStageElementId: 0,
    };

    let selectedElement = null;
    let isDragging = false;
    let dragStartX, dragStartY;

    function saveData() {
        localStorage.setItem('technicalRiderState', JSON.stringify(state));
    }

    function loadData() {
        const savedState = localStorage.getItem('technicalRiderState');
        if (savedState) {
            state = JSON.parse(savedState);
        }
    }

    function renderBandInfo() {
        bandNameInput.value = state.bandInfo.name || '';
        contactNameInput.value = state.bandInfo.contactName || '';
        contactEmailInput.value = state.bandInfo.contactEmail || '';
        contactPhoneInput.value = state.bandInfo.contactPhone || '';
    }

    function renderInstruments() {
        instrumentsContainer.innerHTML = '';
        state.instruments.forEach(instrument => {
            const instrumentEl = document.createElement('div');
            instrumentEl.className = 'instrument';
            instrumentEl.dataset.id = instrument.id;
            instrumentEl.innerHTML = `
                <div class="instrument-header">
                    <input type="text" class="instrument-name" value="${instrument.name}" placeholder="Instrument Name">
                    <div>
                        <button class="add-channel-btn">Add Channel</button>
                        <button class="remove-instrument-btn remove-btn">Remove</button>
                    </div>
                </div>
                <div class="channels-container"></div>
            `;
            const channelsContainer = instrumentEl.querySelector('.channels-container');
            instrument.channels.forEach(channel => {
                const channelEl = createChannelElement(channel);
                channelsContainer.appendChild(channelEl);
            });
            instrumentsContainer.appendChild(instrumentEl);
        });
        updateChannelNumbers();
    }

    function createChannelElement(channel) {
        const channelEl = document.createElement('div');
        channelEl.className = 'channel';
        channelEl.dataset.id = channel.id;
        channelEl.innerHTML = `
            <span class="channel-number">${channel.number}</span>
            <input type="text" class="channel-input" data-field="input" value="${channel.input}" placeholder="Input">
            <input type="text" class="channel-mic" data-field="mic" value="${channel.mic}" placeholder="Mic/DI">
            <input type="text" class="channel-stand" data-field="stand" value="${channel.stand}" placeholder="Stand">
            <button class="remove-channel-btn remove-btn">X</button>
        `;
        return channelEl;
    }

    function updateChannelNumbers() {
        let channelCounter = 1;
        document.querySelectorAll('.instrument').forEach(instrumentEl => {
            instrumentEl.querySelectorAll('.channel').forEach(channelEl => {
                channelEl.querySelector('.channel-number').textContent = channelCounter++;
                const instrumentId = parseInt(instrumentEl.dataset.id);
                const channelId = parseInt(channelEl.dataset.id);
                const instrument = state.instruments.find(i => i.id === instrumentId);
                const channel = instrument.channels.find(c => c.id === channelId);
                if(channel) {
                    channel.number = channelCounter - 1;
                }
            });
        });
    }

    function initStage() {
        const stageContainer = document.querySelector('.stage-container');
        stageCanvas.width = stageContainer.clientWidth;
        stageCanvas.height = stageContainer.clientHeight;
        renderStagePlot();
    }

    function renderStagePlot() {
        ctx.clearRect(0, 0, stageCanvas.width, stageCanvas.height);
        // Render stage outline
        ctx.strokeStyle = '#333';
        ctx.strokeRect(0, 0, stageCanvas.width, stageCanvas.height);

        state.stagePlot.forEach(el => {
            ctx.fillStyle = el.id === selectedElement?.id ? 'rgba(0, 123, 255, 0.7)' : 'rgba(100, 100, 100, 0.8)';
            ctx.fillRect(el.x, el.y, el.width, el.height);
            ctx.fillStyle = '#fff';
            ctx.textAlign = 'center';
            ctx.fillText(el.label, el.x + el.width / 2, el.y + el.height / 2);
        });
    }

    function renderStagePalette() {
        const elements = [
            { type: 'mic', label: 'Mic' },
            { type: 'amp', label: 'Amp' },
            { type: 'drums', label: 'Drums' },
            { type: 'monitor', label: 'Monitor' },
        ];
        stageElementsPalette.innerHTML = '';
        elements.forEach(el => {
            const elDiv = document.createElement('div');
            elDiv.className = 'stage-element';
            elDiv.textContent = el.label;
            elDiv.draggable = true;
            elDiv.addEventListener('dragstart', (e) => {
                e.dataTransfer.setData('application/json', JSON.stringify(el));
            });
            stageElementsPalette.appendChild(elDiv);
        });
    }

    function renderElementProperties() {
        if (!selectedElement) {
            elementProperties.innerHTML = '';
            return;
        }
        elementProperties.innerHTML = `
            <h4>Element Properties</h4>
            <label>Label:</label>
            <input type="text" id="prop-label" value="${selectedElement.label}">
            <button id="update-props-btn">Update</button>
            <button id="delete-element-btn" class="remove-btn">Delete</button>
        `;
    }

    function getElementAtPosition(x, y) {
        return state.stagePlot.find(el =>
            x >= el.x && x <= el.x + el.width &&
            y >= el.y && y <= el.y + el.height
        );
    }

    function generatePDF() {
        document.body.classList.add('printing');

        const element = document.body;
        const opt = {
            margin:       0.5,
            filename:     `${state.bandInfo.name || 'technical-rider'}.pdf`,
            image:        { type: 'jpeg', quality: 0.98 },
            html2canvas:  { scale: 2, useCORS: true },
            jsPDF:        { unit: 'in', format: 'letter', orientation: 'portrait' }
        };

        html2pdf().set(opt).from(element).save().then(() => {
            document.body.classList.remove('printing');
        });
    }

    addInstrumentBtn.addEventListener('click', () => {
        state.instruments.push({
            id: state.nextInstrumentId++,
            name: `Instrument ${state.instruments.length + 1}`,
            channels: [],
        });
        renderInstruments();
        saveData();
    });

    instrumentsContainer.addEventListener('click', e => {
        const instrumentEl = e.target.closest('.instrument');
        if (!instrumentEl) return;
        const instrumentId = parseInt(instrumentEl.dataset.id);
        const instrument = state.instruments.find(i => i.id === instrumentId);

        if (e.target.classList.contains('remove-instrument-btn')) {
            state.instruments = state.instruments.filter(i => i.id !== instrumentId);
            renderInstruments();
            saveData();
        }

        if (e.target.classList.contains('add-channel-btn')) {
            instrument.channels.push({
                id: state.nextChannelId++,
                number: 0,
                input: '',
                mic: '',
                stand: ''
            });
            renderInstruments();
            saveData();
        }

        const channelEl = e.target.closest('.channel');
        if (e.target.classList.contains('remove-channel-btn') && channelEl) {
            const channelId = parseInt(channelEl.dataset.id);
            instrument.channels = instrument.channels.filter(c => c.id !== channelId);
            renderInstruments();
            saveData();
        }
    });

    instrumentsContainer.addEventListener('change', e => {
        const instrumentEl = e.target.closest('.instrument');
        if (!instrumentEl) return;
        const instrumentId = parseInt(instrumentEl.dataset.id);
        const instrument = state.instruments.find(i => i.id === instrumentId);

        if (e.target.classList.contains('instrument-name')) {
            instrument.name = e.target.value;
        }

        const channelEl = e.target.closest('.channel');
        if (channelEl) {
            const channelId = parseInt(channelEl.dataset.id);
            const channel = instrument.channels.find(c => c.id === channelId);
            if (channel) {
                const field = e.target.dataset.field;
                channel[field] = e.target.value;
            }
        }
        saveData();
    });

    [bandNameInput, contactNameInput, contactEmailInput, contactPhoneInput].forEach(input => {
        input.addEventListener('change', (e) => {
            const key = e.target.dataset.key;
            if (key) {
                state.bandInfo[key] = e.target.value;
                saveData();
            }
        });
    });

    exportPdfBtn.addEventListener('click', generatePDF);

    stageCanvas.addEventListener('dragover', e => {
        e.preventDefault();
    });

    stageCanvas.addEventListener('drop', e => {
        e.preventDefault();
        const rect = stageCanvas.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        const data = JSON.parse(e.dataTransfer.getData('application/json'));

        const newElement = {
            id: state.nextStageElementId++,
            type: data.type,
            label: data.label,
            x: x,
            y: y,
            width: 80,
            height: 40,
        };
        state.stagePlot.push(newElement);
        renderStagePlot();
        saveData();
    });

    stageCanvas.addEventListener('mousedown', e => {
        const rect = stageCanvas.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        const element = getElementAtPosition(x, y);

        if (element) {
            selectedElement = element;
            isDragging = true;
            dragStartX = x - selectedElement.x;
            dragStartY = y - selectedElement.y;
        } else {
            selectedElement = null;
        }
        renderStagePlot();
        renderElementProperties();
    });

    stageCanvas.addEventListener('mousemove', e => {
        if (isDragging && selectedElement) {
            const rect = stageCanvas.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            selectedElement.x = x - dragStartX;
            selectedElement.y = y - dragStartY;
            renderStagePlot();
        }
    });

    stageCanvas.addEventListener('mouseup', () => {
        isDragging = false;
        saveData();
    });

    stageCanvas.addEventListener('mouseleave', () => {
        isDragging = false;
        saveData();
    });

    elementProperties.addEventListener('click', e => {
        if (!selectedElement) return;

        if (e.target.id === 'delete-element-btn') {
            state.stagePlot = state.stagePlot.filter(el => el.id !== selectedElement.id);
            selectedElement = null;
            renderStagePlot();
            renderElementProperties();
            saveData();
        }

        if (e.target.id === 'update-props-btn') {
            const newLabel = document.getElementById('prop-label').value;
            selectedElement.label = newLabel;
            renderStagePlot();
            saveData();
        }
    });

    // Initial Load
    loadData();
    renderBandInfo();
    renderInstruments();
    initStage();
    renderStagePalette();
});
