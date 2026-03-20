const URL = require('../models/url')
const shortId = require('shortid')

const shortURL = async (req, res) => {
    const data = req.body;
    const url = data.url;
    const shortURL = shortId();
    URL.create({
        shortId: shortURL,
        redirectURL: url,
        visitorHistory: {
            timestamp: Date.now()
        }
    })
    res.status(200).json({
        shortId: shortURL
    })
};

const accessURL = async (req, res) => {
    const shortURL = req.params.id;

    const user = await URL.findOneAndUpdate({
        shortId: shortURL
    },
        {
            $push: {
                visitorHistory: { timestamp: Date.now() }
            }
        });

    res.redirect(user.redirectURL);
};

module.exports = {
    shortURL,
    accessURL
}