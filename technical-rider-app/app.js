document.addEventListener('DOMContentLoaded', () => {
    let instruments = [];
    let stagePlan = {};

    // DOM Elements
    const instrumentListContainer = document.getElementById('instrument-list');
    const darkModeToggle = document.getElementById('dark-mode-toggle');
    const stage = document.getElementById('stage');
    const addInstrumentFab = document.getElementById('add-instrument-fab');
    const exportPdfButton = document.getElementById('export-pdf');
    const modalBackdrop = document.getElementById('modal-backdrop');
    const modal = document.getElementById('modal');
    const modalTitle = document.getElementById('modal-title');
    const modalForm = document.getElementById('modal-form');

    // Default Data & Colors
    const defaultInstruments = [
      { name: 'Drums', musician: 'Marco', color: 'blue-500', channels: [{ channelNumber: 1, name: 'Kick Drum', mic: 'Audix D6', stand: 'Short Boom', phantom: false },{ channelNumber: 2, name: 'Snare Top', mic: 'SM57', stand: null, phantom: false }] },
      { name: 'Bass Guitar', musician: 'Giulia', color: 'orange-500', channels: [{ channelNumber: 3, name: 'Bass DI', mic: 'DI Box', stand: 'No Stand', phantom: true }] },
      { name: 'Lead Vocals', musician: 'Jane Doe', color: 'purple-500', channels: [{ channelNumber: 4, name: 'Main Vox', mic: 'Beta 58A', stand: 'Straight', phantom: false }] },
    ];
    const colorMap = {
        'blue-500': 'var(--instrument-color-blue)',
        'orange-500': 'var(--instrument-color-orange)',
        'purple-500': 'var(--instrument-color-purple)',
    };

    // Data Persistence
    function saveData() {
        localStorage.setItem('technicalRiderData', JSON.stringify({ instruments, stagePlan }));
    }

    function loadData() {
        const savedData = localStorage.getItem('technicalRiderData');
        if (savedData) {
            const data = JSON.parse(savedData);
            instruments = data.instruments || defaultInstruments;
            stagePlan = data.stagePlan || {};
        } else {
            instruments = defaultInstruments;
            stagePlan = {};
        }
    }

    // Modal Management
    function openModal(title, formHtml, onSubmit) {
        modalTitle.textContent = title;
        modalForm.innerHTML = formHtml;
        modal.classList.remove('hidden');
        modalBackdrop.classList.remove('hidden');
        modalForm.onsubmit = (e) => {
            e.preventDefault();
            onSubmit(new FormData(modalForm));
            closeModal();
        };
    }

    function closeModal() {
        modal.classList.add('hidden');
        modalBackdrop.classList.add('hidden');
    }

    // Rendering
    function render() {
        instrumentListContainer.innerHTML = '';
        instruments.forEach((instrument, instrumentIndex) => {
            const instrumentColor = colorMap[instrument.color] || colorMap['blue-500'];
            const instrumentElement = document.createElement('div');
            instrumentElement.className = 'instrument-card';
            instrumentElement.dataset.instrumentIndex = instrumentIndex;
            instrumentElement.style.setProperty('--instrument-color', instrumentColor);

            let channelsHtml = '';
            instrument.channels.forEach((channel, channelIndex) => {
                channelsHtml += `
                    <div class="channel-row group" data-channel-index="${channelIndex}">
                        <div class="channel-number">${channel.channelNumber}</div>
                        <div class="channel-details">
                            <div class="channel-name">${channel.name}</div>
                            <div class="channel-tags">
                                ${channel.mic ? `<span class="tag">${channel.mic === 'DI Box' ? '<span class="material-symbols-outlined">settings_input_hdmi</span>' : ''}${channel.mic}</span>` : ''}
                                ${channel.stand ? `<span class="tag ${channel.stand === 'No Stand' ? 'tag-red' : ''}">${channel.stand}</span>` : ''}
                            </div>
                        </div>
                        <div class="channel-actions">
                            <button class="phantom-power ${channel.phantom ? 'active' : ''}"><span class="material-symbols-outlined">bolt</span></button>
                        </div>
                    </div>
                `;
            });

            instrumentElement.innerHTML = `
                <div class="instrument-header">
                    <div class="instrument-info">
                        <div class="instrument-color-bar"></div>
                        <div>
                            <h3 class="instrument-name">${instrument.name}</h3>
                            <div class="instrument-musician">
                                <span class="material-symbols-outlined">person</span>
                                <span>${instrument.musician}</span>
                            </div>
                        </div>
                    </div>
                    <button class="edit-button"><span class="material-symbols-outlined">edit</span></button>
                </div>
                <div class="channels-container">${channelsHtml}</div>
                <button class="add-channel-button">
                    <span class="material-symbols-outlined">add_circle</span> Add Channel to ${instrument.name}
                </button>
            `;
            instrumentListContainer.appendChild(instrumentElement);
        });

        stage.innerHTML = '';
        instruments.forEach((instrument, index) => {
            const draggable = document.createElement('div');
            draggable.className = 'draggable';
            draggable.textContent = instrument.name;
            draggable.dataset.instrumentIndex = index;
            draggable.style.setProperty('--instrument-color', colorMap[instrument.color] || colorMap['blue-500']);

            if (stagePlan[index]) {
                draggable.style.left = stagePlan[index].x;
                draggable.style.top = stagePlan[index].y;
            } else {
                draggable.style.left = `${(index * 110) % (stage.offsetWidth - 100)}px`;
                draggable.style.top = '10px';
            }
            stage.appendChild(draggable);
        });
    }

    // Event Handlers & Actions
    function handleInstrumentClick(event) {
        const target = event.target;
        const instrumentCard = target.closest('.instrument-card');
        if (!instrumentCard) return;
        const instrumentIndex = parseInt(instrumentCard.dataset.instrumentIndex, 10);
        const instrument = instruments[instrumentIndex];

        if (target.closest('.edit-button')) {
            openModal('Edit Instrument', `
                <label for="name">Instrument Name</label>
                <input type="text" id="name" name="name" value="${instrument.name}" required>
                <label for="musician">Musician</label>
                <input type="text" id="musician" name="musician" value="${instrument.musician}" required>
                <button type="submit">Save Changes</button>
            `, (formData) => {
                instrument.name = formData.get('name');
                instrument.musician = formData.get('musician');
                saveData();
                render();
            });
        }

        if (target.closest('.add-channel-button')) {
            openModal('Add Channel', `
                <label for="name">Channel Name</label>
                <input type="text" id="name" name="name" required>
                <label for="mic">Microphone/DI</label>
                <input type="text" id="mic" name="mic" value="SM58">
                <label for="stand">Stand</label>
                <input type="text" id="stand" name="stand" value="Boom">
                <button type="submit">Add Channel</button>
            `, (formData) => {
                const highestChannel = instruments.flatMap(inst => inst.channels).reduce((max, ch) => Math.max(max, ch.channelNumber), 0);
                const newChannel = {
                    channelNumber: highestChannel + 1,
                    name: formData.get('name'),
                    mic: formData.get('mic'),
                    stand: formData.get('stand'),
                    phantom: false,
                };
                instrument.channels.push(newChannel);
                saveData();
                render();
            });
        }

        const channelRow = target.closest('.channel-row');
        if (target.closest('.phantom-power') && channelRow) {
            const channelIndex = parseInt(channelRow.dataset.channelIndex, 10);
            instrument.channels[channelIndex].phantom = !instrument.channels[channelIndex].phantom;
            saveData();
            render();
        }
    }

    addInstrumentFab.addEventListener('click', () => {
        openModal('Add New Instrument', `
            <label for="name">Instrument Name</label>
            <input type="text" id="name" name="name" required>
            <label for="musician">Musician</label>
            <input type="text" id="musician" name="musician" required>
            <label for="color">Color</label>
            <select id="color" name="color">
                <option value="blue-500">Blue</option>
                <option value="orange-500">Orange</option>
                <option value="purple-500">Purple</option>
            </select>
            <button type="submit">Create Instrument</button>
        `, (formData) => {
            const newInstrument = {
                name: formData.get('name'),
                musician: formData.get('musician'),
                color: formData.get('color'),
                channels: []
            };
            instruments.push(newInstrument);
            saveData();
            render();
        });
    });

    // Drag and Drop Logic
    let activeDraggable = null;
    let offsetX = 0;
    let offsetY = 0;

    stage.addEventListener('mousedown', (e) => {
        if (e.target.classList.contains('draggable')) {
            activeDraggable = e.target;
            offsetX = e.clientX - activeDraggable.offsetLeft;
            offsetY = e.clientY - activeDraggable.offsetTop;
            activeDraggable.style.cursor = 'grabbing';
        }
    });

    document.addEventListener('mousemove', (e) => {
        if (activeDraggable) {
            e.preventDefault();
            const x = e.clientX - offsetX;
            const y = e.clientY - offsetY;
            const constrainedX = Math.max(0, Math.min(x, stage.offsetWidth - activeDraggable.offsetWidth));
            const constrainedY = Math.max(0, Math.min(y, stage.offsetHeight - activeDraggable.offsetHeight));
            activeDraggable.style.left = `${constrainedX}px`;
            activeDraggable.style.top = `${constrainedY}px`;
        }
    });

    document.addEventListener('mouseup', () => {
        if (activeDraggable) {
            const instrumentIndex = activeDraggable.dataset.instrumentIndex;
            stagePlan[instrumentIndex] = { x: activeDraggable.style.left, y: activeDraggable.style.top };
            saveData();
            activeDraggable.style.cursor = 'grab';
            activeDraggable = null;
        }
    });

    // Event Listeners
    darkModeToggle.addEventListener('click', () => document.documentElement.classList.toggle('dark'));
    instrumentListContainer.addEventListener('click', handleInstrumentClick);
    modalBackdrop.addEventListener('click', closeModal);
    exportPdfButton.addEventListener('click', () => {
        const element = document.querySelector('main');
        html2pdf().set({ margin: 1, filename: 'technical-rider.pdf', image: { type: 'jpeg', quality: 0.98 }, html2canvas: { scale: 2 }, jsPDF: { unit: 'in', format: 'letter', orientation: 'portrait' } }).from(element).save();
    });

    // Initial Load
    loadData();
    render();
});
