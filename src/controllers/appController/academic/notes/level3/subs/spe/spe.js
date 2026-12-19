let speFlow = require('../../../../../../flows/botReplies/note_levels/level_3/level_3_subs/spe/spe_flow')
let SubTopicTrans = require('../../../../../translaters/SubTopicTrans')


let routePrefix = "app/notes/3/spe"

let speApp = SubTopicTrans(routePrefix, speFlow)

module.exports = speApp
