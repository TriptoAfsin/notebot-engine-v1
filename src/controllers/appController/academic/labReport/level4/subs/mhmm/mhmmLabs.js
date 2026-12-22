let mhmmLabFlow = require('../../../../../../flows/botReplies/lab_levels/level_4/level_4_lab_subs/mhmm/mhmmLabFlow')
let SubTopicTrans = require('../../../../../translaters/SubTopicTrans')


let routePrefix = "app/labs/4/mhmm"

let mhmmLabApp = SubTopicTrans(routePrefix, mhmmLabFlow)

module.exports = mhmmLabApp