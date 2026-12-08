let omFlow = require('../../../../../../flows/botReplies/note_levels/level_3/level_3_subs/om/om_flow')
let SubTopicTrans = require('../../../../../translaters/SubTopicTrans')


let routePrefix = "app/notes/3/om"

let omApp = SubTopicTrans(routePrefix, omFlow)

module.exports = omApp
