let tpdFlow = require('../../../../../../flows/botReplies/note_levels/level_3/level_3_subs/tpd/tpd_flow')
let SubTopicTrans = require('../../../../../translaters/SubTopicTrans')


let routePrefix = "app/notes/3/tpd"

let tpdApp = SubTopicTrans(routePrefix, tpdFlow)

module.exports = tpdApp
