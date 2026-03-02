function isIPAddress(ip) {
    const ipPattern = /^(25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?)\.(25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?)\.(25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?)\.(25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?)$/;
    return ipPattern.test(ip);
}

function findRGBA(text) {
    const rgbaPattern = /rgba\(\s*(\d{1,3})\s*,\s*(\d{1,3})\s*,\s*(\d{1,3})\s*,\s*(0|1|0?\.\d+)\s*\)/;
    const match = text.match(rgbaPattern);
    return match ? match[0] : null;
}

function findHexColor(text) {
    const hexPattern = /#([0-9A-Fa-f]{3}|[0-9A-Fa-f]{6})\b/g;
    const matches = text.match(hexPattern);
    return matches ? matches[0] : null;
}

function findTags(text, tag) {
    const tagPattern = new RegExp(`<${tag}[^>]*>`, 'gi');
    return text.match(tagPattern) || [];
}

function findPosNum(text) {
    const numPattern = /\b[1-9]\d*(?:\.\d+)?\b|0\.\d+\b/g;
    return text.match(numPattern) || [];
}

function findDates(text) {
    const datePattern = /\b\d{4}-(0[1-9]|1[0-2])-(0[1-9]|[12]\d|3[01])\b/g;
    return text.match(datePattern) || [];
}

function findEmail(text) {
    const emailPattern = /\b[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Z|a-z]{2,}\b/g;
    return text.match(emailPattern) || [];
}