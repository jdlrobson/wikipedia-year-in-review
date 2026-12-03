import toReadable from './toReadable';
import { toFactMessage } from "./toFactMessage";
import generateHeatmap from './heatmap';
const LIGHTNING = {
	source: 'https://upload.wikimedia.org/wikipedia/commons/5/56/WP20Symbols_2019_dosangriff.png',
	width: 512,
	height: 401
};

/**
 * @param {YIRStats} stats
 * @return {YIRFact[]}
 */
export default ( stats ) => {
    const streak = stats.streak.longestStreak;
    if ( streak <= 1 ) {
        return [];
    }
    const image = stats.editedDates && stats.editedDates.length ?
        generateHeatmap( stats.editedDates, stats.year - 1 ) :
        LIGHTNING;
    return [ {
        message: toFactMessage(
            'streak-message',
            toReadable( streak )
        ),
        image
    } ];
}