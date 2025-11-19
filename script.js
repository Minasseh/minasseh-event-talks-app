document.addEventListener('DOMContentLoaded', () => {
  const scheduleContainer = document.getElementById('schedule');
  const searchInput = document.getElementById('searchInput');
  let talks = [];

  fetch('/api/talks')
    .then(response => response.json())
    .then(data => {
      talks = data;
      renderSchedule(talks);
    });

  searchInput.addEventListener('input', () => {
    const searchTerm = searchInput.value.toLowerCase();
    const filteredTalks = talks.filter(talk => {
      if (talk.title === 'Lunch Break') return true;
      return talk.category.some(cat => cat.toLowerCase().includes(searchTerm));
    });
    renderSchedule(filteredTalks);
  });

  function renderSchedule(talksToRender) {
    scheduleContainer.innerHTML = '';
    let currentTime = new Date();
    currentTime.setHours(10, 0, 0, 0);

    talksToRender.forEach(talk => {
      const talkElement = document.createElement('div');
      talkElement.classList.add('talk');

      const timeString = currentTime.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
      const talkTime = document.createElement('div');
      talkTime.classList.add('talk-time');
      talkTime.textContent = timeString;
      talkElement.appendChild(talkTime);

      const talkTitle = document.createElement('h2');
      talkTitle.classList.add('talk-title');
      talkTitle.textContent = talk.title;
      talkElement.appendChild(talkTitle);

      if (talk.speakers.length > 0) {
        const talkSpeakers = document.createElement('div');
        talkSpeakers.classList.add('talk-speakers');
        talkSpeakers.textContent = `by ${talk.speakers.join(', ')}`;
        talkElement.appendChild(talkSpeakers);
      }

      if (talk.category.length > 0) {
        const talkCategory = document.createElement('div');
        talkCategory.classList.add('talk-category');
        talk.category.forEach(cat => {
          const categorySpan = document.createElement('span');
          categorySpan.textContent = cat;
          talkCategory.appendChild(categorySpan);
        });
        talkElement.appendChild(talkCategory);
      }

      const talkDescription = document.createElement('p');
      talkDescription.classList.add('talk-description');
      talkDescription.textContent = talk.description;
      talkElement.appendChild(talkDescription);

      scheduleContainer.appendChild(talkElement);

      currentTime.setMinutes(currentTime.getMinutes() + 60 + 10); // 1 hour talk + 10 min break
    });
  }
});
