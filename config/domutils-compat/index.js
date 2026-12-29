// domutils 4 is the only patched line, but cheerio 1.2.0 (via css-select 5)
// still expects the domhandler helpers that domutils 3 re-exported.
// Delete this once cheerio supports domutils 4.
export * from "domutils-upstream";
export { isTag, isCDATA, isText, isComment, isDocument, hasChildren } from "domhandler";
