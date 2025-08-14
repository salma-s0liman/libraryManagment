

export const findOne = async ({ model, filter = {}, select = "" } = {}) => {
    return await model.findOne(filter).select(select)
}

export const find = async ({ model, select = "" , sort = {} } = {}) => {
    return await model.find().select(select).sort(sort)
}


export const findById = async ({ model, id, select = ""} = {}) => {
    return await model.findById(id).select(select)
}

export const create = async ({
    model,
    data = [{}],
    options = { validateBeforeSave: true }
}) => {
    return await model.create(data, options )
}

export const updateOne = async ({
    model,
    filter = {},
    data = {},
    options = { runValidators: true}
} = {}) => {
    return await model.updateOne(filter, data, options)

}

export const findByIdAndUpdate = async({
    model,
    id,
    data = {},
    options = { runValidators: true}
} = {}) => {
    return await model.findByIdAndUpdate(id, data, options)
}