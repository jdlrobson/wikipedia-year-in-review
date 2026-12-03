import message from '../message';

/**
 * @param {string} project
 * @param {string} title
 * @return {string}
 */
const wikiUrl = (project, title) => {
	return `https://${project}/wiki/${encodeURIComponent(title)}`;
};

/**
 * @param {YIRStats} stats
 * @param {string} project
 * @return {YIRFact[]}
 */
export default ( stats, project ) => {
	const offset = stats.top5.length;
	return ( stats.articleCreations || [] ).map( ( title, i ) => {
		const link = `<span>[[<a class="wikiLink" href="${wikiUrl(project, title)}">${title}</a>]]</span>`;
		return {
			image: stats.thumbs[offset + i],
			message: `${ message.message( 'you-created' ) } ${link}`
		};
	} );
}
