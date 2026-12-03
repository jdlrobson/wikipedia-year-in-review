const CELL = 28;
const GAP = 6;
const EDIT_COLOR = '#14866d';
const GRID_COLOR = '#d0d7de';
const LABEL_COLOR = '#57606a';
const LABEL_HEIGHT = 36;
const SCALE = 2;
const MONTH_LETTERS = [ 'J', 'F', 'M', 'A', 'M', 'J', 'J', 'A', 'S', 'O', 'N', 'D' ];

/**
 * Renders a GitHub-style contribution heatmap (7 rows, one per weekday;
 * one column per week; month initials along the top) as a canvas PNG data URL.
 * @param {string[]} editedDates ISO (YYYY-MM-DD) dates the user edited on
 * @param {number} year
 * @return {YIRImage}
 */
export default ( editedDates, year ) => {
    const edited = new Set( editedDates );
    const start = new Date( Date.UTC( year, 0, 1 ) );
    const end = new Date( Date.UTC( year, 11, 31 ) );
    const gridStart = new Date( start );
    gridStart.setUTCDate( gridStart.getUTCDate() - gridStart.getUTCDay() );
    const totalDays = Math.round( ( end.getTime() - gridStart.getTime() ) / 86400000 ) + 1;
    const columns = Math.ceil( totalDays / 7 );
    const width = columns * ( CELL + GAP ) + GAP;
    const gridHeight = 7 * ( CELL + GAP ) + GAP;
    const height = LABEL_HEIGHT + gridHeight;

    const canvas = document.createElement( 'canvas' );
    canvas.width = width;
    canvas.height = height;
    const ctx = canvas.getContext( '2d' );
    if ( !ctx ) {
        return { source: '', width: 0, height: 0 };
    }
    ctx.fillStyle = '#ffffff';
    ctx.fillRect( 0, 0, width, height );

    for ( let i = 0; i < totalDays; i++ ) {
        const date = new Date( gridStart );
        date.setUTCDate( date.getUTCDate() + i );
        if ( date < start || date > end ) {
            continue;
        }
        const col = Math.floor( i / 7 );
        const row = date.getUTCDay();
        const x = GAP + col * ( CELL + GAP );
        const y = LABEL_HEIGHT + GAP + row * ( CELL + GAP );
        ctx.strokeStyle = GRID_COLOR;
        ctx.lineWidth = 1;
        ctx.strokeRect( x + 0.5, y + 0.5, CELL - 1, CELL - 1 );
        if ( edited.has( date.toISOString().split( 'T' )[0] ) ) {
            ctx.fillStyle = EDIT_COLOR;
            ctx.fillRect( x, y, CELL, CELL );
        }
    }

    ctx.fillStyle = LABEL_COLOR;
    ctx.font = `bold ${CELL * 0.7}px sans-serif`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    for ( let m = 0; m < 12; m++ ) {
        const firstOfMonth = new Date( Date.UTC( year, m, 1 ) );
        const dayIndex = Math.round( ( firstOfMonth.getTime() - gridStart.getTime() ) / 86400000 );
        const col = Math.floor( dayIndex / 7 );
        const x = GAP + col * ( CELL + GAP ) + CELL / 2;
        ctx.fillText( MONTH_LETTERS[m], x, LABEL_HEIGHT / 2 );
    }

    return {
        source: canvas.toDataURL( 'image/png' ),
        width: width / SCALE,
        height: height / SCALE
    };
};
