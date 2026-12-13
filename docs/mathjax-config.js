// MathJax 4 Configuration
// This file must be loaded BEFORE mathjax startup.js
window.MathJax = {
  loader: {
    load: ["input/asciimath", "output/chtml", "ui/menu"]
  },
  asciimath: {
    delimiters: [["`", "`"]]
  },
  options: {
    renderActions: {
      // After find (10), before compile (20). Only change MathJax's display copy.
      normalizeHbar: [15, (doc) => {
        for (const item of doc.math) {
          if (item.inputJax.name === "AsciiMath") {
            item.math = item.math.replace(/\bhbar\b/g, "ℏ");
          }
        }
      }, ""]
    }
  },
  output: {
    displayOverflow: "linebreak"
  },
  linebreaks: {
    inline: true,
    width: "100%",
    lineleading: 0.2
  }
};
