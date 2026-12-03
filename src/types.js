/**
 * @typedef {Object} YIRImage
 * @property {string} source
 * @property {number} width
 * @property {number} height
 */
/**
 * @typedef {Object} YIRStatus
 * @property {string} text
 * @property {null|Date} date
 */
/**
 * @typedef {Object} YIRPage
 * @property {string} title
 * @property {number} count
 * @property {string} [user]
 */
/**
 * @typedef {Object} YIRDay
 * @property {number} day
 * @property {number} hour
 * @property {number} count
 */
/**
 * @typedef {Object} YIRTimeSlot
 * @property {string} timespan
 * @property {number} count
 */
/**
 * @typedef {Object} YIRFact
 * @property {YIRImage} [image]
 * @property {string} message
 * @property {string} [class]
 */
/**
 * @typedef {Object} YIRStatsThanks
 * @property {YIRPage[]} topThanksTo
 * @property {number} thanksCount
 */
/**
 * @typedef {Object} YIRStatsThanked
 * @property {YIRPage[]} topThanksFrom
 * @property {number} thankedCount
 */
/**
 * @typedef {Object} YIRStreak
 * @property {number} currentStreak
 * @property {number} longestStreak
 * @property {Date} [longestStreakStartDate]
 */
/**
 * @typedef {Object} YIRStatsContribs
 * @property {number} templateEdits
 * @property {number} interfaceEdits
 * @property {number} talkEdits
 * @property {number} totalEdits
 * @property {number} articlesNumber
 * @property {number} totalBytes
 * @property {number} [paragraphs]
 * @property {number} talkEdits
 * @property {number} pageEdits non-zero on wikisource
 * @property {number} articleEdits
 * @property {number} articlesCreated
 * @property {number} fileUploads
 * @property {string[]} articleCreations
 * @property {YIRPage[]} top5
 * @property {YIRDay[]} dayofweek
 * @property {YIRTimeSlot[]} hourofweek
 * @property {YIRImage[]} thumbs
 * @property {YIRStreak} streak
 * @property {string[]} [editedDates] ISO (YYYY-MM-DD) dates within the year the user edited on
 */
/**
 * @typedef {Object} YIRStatsMeta
 * @property {number} year
 * @property {string} project
 */
/**
 * @typedef {Object} YIRStatsUser
 * @property {string[]} usergroups
 * @property {string|null} userregistration
 */
/**
 * @typedef {YIRStatsContribs & YIRStatsThanked & YIRStatsThanks & YIRStatsMeta & YIRStatsUser} YIRStats
 */
/**
 * @typedef {Object} ApiListObj
 * @property {string} title
 * @property {string} user
 * @property {number} ns
 * @property {boolean} new
 * @property {boolean} minor
 * @property {boolean} top
 * @property {number} [sizediff]
 * @property {string} timestamp
 */
/**
 * @typedef {Object} ApiUserListObj
 * @property {string} name
 * @property {number} userid
 * @property {string} registration
 * @property {string[]} groups
 */
/**
 * @typedef {Object} ApiQueryObject
 * @property {ApiListObj[]} [logevents]
 * @property {ApiListObj[]} [usercontribs]
 * @property {ApiUserListObj[]} [users]
 */
/**
 * @typedef {Record<string, string>} ApiContinueObject
 */
/**
 * @typedef {Object} ApiRawResponse
 * @property {ApiQueryObject} query
 * @property {ApiContinueObject} continue
 */
