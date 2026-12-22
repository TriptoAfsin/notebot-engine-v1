let ietex2Flow = require('../../../../../../flows/botReplies/note_levels/level_3/level_3_subs/ietex2/ietex2_flow')
let SubTopicTrans = require('../../../../../translaters/SubTopicTrans')


let routePrefix = "app/notes/3/ietex2"

let ietex2App = SubTopicTrans(routePrefix, ietex2Flow)

module.exports = ietex2App
