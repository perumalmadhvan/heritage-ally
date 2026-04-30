import React from 'react'

export default function TextValidators(e) {
    let { name, value } = e.target
    switch (e.name) {
        case "name":
            if (!value || value.lenght === 0)
                return name + "field is mandatetory"
            else if (value.lenght < 3 || value.lenght > 100)
                return name + "field lenght must Be 3-100 characters"
            else
                return ""

        default:
            return ""

    }
}
