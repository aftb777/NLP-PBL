function summarizeText() {
  const input = document.getElementById("inputText").value;
  const output = document.getElementById("outputText");

  if (input.trim() === "") {
    output.innerText = "Please enter some text to summarize.";
    return;
  }

  // Dummy summary (backend NLP model baad me connect hoga)
  output.innerText =
    "This is a sample summary. The actual summarized text will appear here once the NLP model is connected.";
}
