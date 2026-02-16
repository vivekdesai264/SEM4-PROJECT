const monoose = require('mongoose');

const foodSchema = monoose.Schema({
    name:String,
    description:String,
    price:Number,
    category:String,
    image:String
})

app.get('/api/food', function (request, response) {
    console.log('Queries from frotend: ', request.query)
    let { filterQuery, searchQuery } = request.query

    if (filterQuery === 'all' && searchQuery === "") {
        FOODITEMS.find()
            .then(function (result) {
                response.json(result)
            })
            .catch(function (error) {
                response.json({ message: "Failed to fetch food data", err: error })
            })
    }
    else if (filterQuery === 'all' && searchQuery !== '') {
        FOODITEMS.find({ name: { $regex: searchQuery, $options: "i" } })
            .then(function (result) {
                response.json(result)
            })
            .catch(function (error) {
                response.json({ message: "Failed to fetch food data", err: error })
            })

    }
    else {
        FOODITEMS.find({ name: { $regex: searchQuery, $options: "i" }, category: { $regex: filterQuery, $options: "i" } })
            .then(function (result) {
                response.json(result)
            })
            .catch(function (error) {
                response.json({ message: "Failed to fetch food data", err: error })
            })


    }

})

const FOODITEMS = monoose.model("food",foodSchema)

module.exports=FOODITEMS

