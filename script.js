 function fetchISSData() {
      // Fetch ISS Location
      fetch("http://api.open-notify.org/iss-now.json")
        .then(res => res.json())
        .then(data => {
          const { latitude, longitude } = data.iss_position;
          document.getElementById("location").innerText =
            `Latitude: ${latitude}, Longitude: ${longitude}`;
        });

      // Fetch People in Space
      fetch("http://api.open-notify.org/astros.json")
        .then(res => res.json())
        .then(data => {
          const peopleList = document.getElementById("people");
          peopleList.innerHTML = "";
          data.people.forEach(person => {
            const li = document.createElement("li");
            li.innerText = `${person.name} (${person.craft})`;
            peopleList.appendChild(li);
          });
        });
    }

    // Fetch immediately and then refresh every 5s
    fetchISSData();
    setInterval(fetchISSData, 5000);