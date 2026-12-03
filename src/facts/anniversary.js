import message from '../message';
import { toFactMessage } from "./toFactMessage";

const WORKING = {
	source: 'https://upload.wikimedia.org/wikipedia/commons/1/1f/Adapted_Wikipedia20symbols_working_w.svg',
	width: 512,
	height: 401
};

const PROJECT_PATTERN = /[^.]*\.(wikivoyage|wikinews|wikiversity|wikibooks|wikiquote|wiktionary|wikifunctions|wikisource|wikipedia|mediawiki|wikidata|wikimedia)\.org$/;

/**
 * @param {string} project
 * @return {string}
 */
const projectMessageKey = ( project ) => {
	if ( project === 'commons.wikimedia.org' ) {
		return 'project-commons';
	}
	const match = project.match( PROJECT_PATTERN );
	return match ? `project-${match[1]}` : 'project-wikipedia';
};

/**
 * @param {number} n
 * @return {string}
 */
const ordinal = ( n ) => {
	const rem100 = n % 100;
	if ( rem100 >= 11 && rem100 <= 13 ) {
		return `${n}th`;
	}
	switch ( n % 10 ) {
		case 1: return `${n}st`;
		case 2: return `${n}nd`;
		case 3: return `${n}rd`;
		default: return `${n}th`;
	}
};

/**
 * @param {number} years
 * @return {string|null}
 */
const labelKey = ( years ) => {
	if ( years >= 20 ) {
		return 'editor-label-pioneer';
	} else if ( years >= 15 ) {
		return 'editor-label-veteran';
	} else if ( years >= 10 ) {
		return 'editor-label-stalwart';
	} else if ( years >= 5 ) {
		return 'editor-label-custodian';
	} else if ( years >= 2 ) {
		return 'editor-label-guardian';
	} else if ( years >= 1 ) {
		return 'editor-label-builder';
	}
	return null;
};

/**
 * @param {YIRStats} stats
 * @return {YIRFact[]}
 */
export default ( stats ) => {
	if ( !stats.userregistration ) {
		return [];
	}
	const registrationYear = new Date( stats.userregistration ).getUTCFullYear();
	// stats.year is the year *after* the reviewed year (see yir.js).
	const editedYear = stats.year - 1;
	const years = editedYear - registrationYear + 1;
	const label = labelKey( years );
	if ( years < 1 || !label ) {
		return [];
	}
	return [ {
		message: toFactMessage(
			'edit-anniversary-message',
			ordinal( years ),
			message.message( projectMessageKey( stats.project ) ),
			message.message( label )
		),
		image: WORKING
	} ];
};
