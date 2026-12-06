const form = document.getElementById("profileForm");
const result = document.getElementById("profileResult");
const message = document.getElementById("message");
const submitBtn = document.getElementById("submitBtn");

form.addEventListener("submit", async (event) => {
    event.preventDefault();

    const profileData = {
        name: document.getElementById("name").value.trim(),
        bio: document.getElementById("bio").value.trim(),
        image_url: document.getElementById("imageUrl").value.trim()
    };

    message.textContent = "";
    submitBtn.disabled = true;
    submitBtn.textContent = "Generating...";

    try {
        const response = await fetch("/api/profile", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(profileData)
        });

        const data = await response.json();

        if (!response.ok) {
            throw new Error(data.error || "Unable to create profile");
        }

        const profile = data.profile;
        result.replaceChildren();

        const image = document.createElement("img");
        image.className = "profile-image";
        image.src = profile.image_url;
        image.alt = "Profile photo";
        image.referrerPolicy = "no-referrer";

        image.addEventListener("error", () => {
            image.alt = "Image could not be loaded";
            image.removeAttribute("src");
        });

        const name = document.createElement("h3");
        name.textContent = profile.name;

        const bio = document.createElement("p");
        bio.className = "profile-bio";
        bio.textContent = profile.bio;

        result.append(image, name, bio);
        message.textContent = data.message;
        message.style.color = "green";

    } catch (error) {
        message.textContent = error.message;
        message.style.color = "red";
    } finally {
        submitBtn.disabled = false;
        submitBtn.textContent = "Generate Profile";
    }
});
