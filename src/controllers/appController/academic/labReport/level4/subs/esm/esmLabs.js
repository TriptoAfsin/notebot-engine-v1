let esmLabFlow = require('../../../../../../flows/botReplies/lab_levels/level_4/level_4_lab_subs/esm/esmLabFlow')
let SubTopicTrans = require('../../../../../translaters/SubTopicTrans')


let routePrefix = "app/labs/4/esm"

let esmLabApp = SubTopicTrans(routePrefix, esmLabFlow)

module.exports = esmLabApp