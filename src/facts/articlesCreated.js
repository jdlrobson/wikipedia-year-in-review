import toReadable from "./toReadable";
import { toFactMessage } from "./toFactMessage";

const COLLABORATION = {
	source: 'https://upload.wikimedia.org/wikipedia/commons/c/c2/Adapted_Wikipedia20symbol_collaboration.svg',
	width: 512,
	height: 401
};

/**
 * @param {YIRStats} stats
 * @return {YIRFact[]}
 */
export default ( stats ) => {
	if ( !stats.articlesCreated ) {
		return [];
	}
	return [ {
		message: toFactMessage(
			'articles-created-message',
			toReadable( stats.articlesCreated )
		),
		image: COLLABORATION
	} ];
};
