
export default function ImageValidators(e) {
    if (e.target.files.length === 0)
        return "pelese upload an an image"
    else if (e.target.files.length === 1) {
        let file = e.target.files[0]
        if (!(["image/jpeg", "image/jpg", "image/png", "image/gif", "image/webp"].includes(file.type)))
            return `invalid pic type, please upload a pic of type .jpg, .jpeg, .png, .gif, .webp`
        else if (file.size > 1048576)
            return "pic is to heavy, please upload an image upto 1 MB"
        else
            return ""

    }
    else {

    }
}
