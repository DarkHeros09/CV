package homepage

// transparentPixel is a 1×1 transparent GIF used to blank the lightbox image
// between opens. Keeping it a non-null string avoids Datastar treating a null
// signal assignment as a deletion (which breaks the src binding).
const transparentPixel = "data:image/gif;base64,R0lGODlhAQABAAAAACH5BAEKAAEALAAAAAABAAEAAAICTAEAOw=="
