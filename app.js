const prompts = [
  "A cinematic anime-style battle between two mysterious figures inside a realistic Minecraft world, camera angle dynamic and lighting dramatic.",
  "A calm scene in a Roblox world where an anime-inspired explorer discovers an ancient glowing portal, wind effects and soft colors.",
  "Two shadowy anime characters face off on top of a tall Minecraft tower, particles and light flashes fill the scene.",
  "An emotional anime-style character walking through a rainy Roblox city, camera tracking slowly as reflections move on the ground.",
  "A serene anime student sits beside a campfire in a pixelated Minecraft forest at night, soft ambient sound and gentle lighting.",
  "An epic chase through a Roblox maze between two unknown figures in anime style, the camera shakes slightly for tension.",
  "A mysterious anime figure floating above a Minecraft village during sunset, glowing particles surround them.",
  "An anime-inspired swordsman in a Roblox world defends against an unseen enemy, action camera close-up with motion blur."
];

document.getElementById("generateBtn").addEventListener("click", () => {
  const container = document.getElementById("promptContainer");
  container.innerHTML = "";
  const shuffled = prompts.sort(() => 0.5 - Math.random());
  shuffled.slice(0, 3).forEach(p => {
    const div = document.createElement("div");
    div.className = "bg-gray-800 p-4 rounded-lg shadow";
    div.textContent = p;
    container.appendChild(div);
  });
});
