import main from './main';
import anniversary from './anniversary';
import articlesCreated from './articlesCreated';
import articleCreations from './articleCreations';
import habits from './habits';
import paragraphs from './paragraphs';
import topArticles from './topArticles';
import thanks from './thanks';
import talk from './talk';
import templates from './templates';
import interfaces from './interface';
import streak from './streak';

/**
 * @param {YIRStats} stats
 * @return {YIRFact[]}
 */
function facts( stats ) {
    const year = stats.year;
    const project = stats.project;
    let /** @type {YIRFact[]} */ pages = [];
    pages = pages.concat( anniversary( stats ) );
    pages.push( main( stats, year, project ) )
    pages = pages.concat( articlesCreated( stats ) );
    pages = pages.concat( streak( stats ) );
    pages = pages.concat( paragraphs( stats ) );
    pages = pages.concat( habits( stats ) );
    pages = pages.concat( articleCreations( stats, project ) );
    pages = pages.concat( topArticles( stats, project ) );
    pages = pages.concat( talk( stats ) );
    pages = pages.concat( templates( stats ) );
    pages = pages.concat( interfaces( stats ) );
    pages = pages.concat( thanks( stats ) );
    return pages;
}

export default facts;
