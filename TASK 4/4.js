const text = document.getElementById("text-container");
const colorBox = document.getElementById("colorbox");
const colorBtn = document.getElementById("colorchange");
const fontSize = document.getElementById("fontsize");
const italicBtn = document.getElementById("italic");
const underlineBtn = document.getElementById("underline");
const boldBtn = document.getElementById("bold");
const fontList = document.getElementById("list");
const getStyleBtn = document.getElementById("getstyle");
const cssProps = document.getElementById("css-props");

colorBtn.onclick = function () {
    text.style.color = colorBox.value;
};

fontSize.oninput = function () {
    text.style.fontSize = fontSize.value + "px";
};

italicBtn.onclick = function () {
    text.style.fontStyle =
        text.style.fontStyle === "italic" ? "normal" : "italic";
};

underlineBtn.onclick = function () {
    text.style.textDecoration =
        text.style.textDecoration === "underline" ? "none" : "underline";
};

boldBtn.onclick = function () {
    text.style.fontWeight =
        text.style.fontWeight === "bold" ? "normal" : "bold";
};

fontList.onchange = function () {
    text.style.fontFamily = fontList.value;
};

getStyleBtn.onclick = function () {
    cssProps.innerText =
        "color: " + text.style.color + "; " +
        "font-size: " + text.style.fontSize + "; " +
        "font-family: " + text.style.fontFamily + "; " +
        "text-decoration: " + text.style.textDecoration + "; " +
        "font-style: " + text.style.fontStyle + "; " +
        "font-weight: " + text.style.fontWeight + ";";
};
