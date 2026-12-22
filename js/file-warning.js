// Navadna skripta, ker se moduli prek file:// ne naložijo.
if (location.protocol === "file:") document.getElementById("file-warning").hidden = false
