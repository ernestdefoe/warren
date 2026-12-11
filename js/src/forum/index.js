import app from 'flarum/forum/app';

import decorateRow from './decorateRow';
import addRightRail from './addRightRail';
import addSidebarToggle from './addSidebarToggle';
import addSortOptions from './addSortOptions';
import addPostVotes from './addPostVotes';
import addThreading from './addThreading';
import dontTranslateAvatars from './dontTranslateAvatars';

// NOTE: the Admin extender is exported from js/src/admin/index.js and NOWHERE
// else. It calls app.registry, which exists only on the admin frontend —
// re-exporting it here runs it during forum boot and takes the whole forum
// down with "Cannot read properties of undefined (reading 'for')". The forum's
// own extenders (model attributes) are in ./extend.js.

/*
 * Priority -100 so this initializer runs LAST.
 *
 * `extend()` wraps: each registration wraps the previous one, so the callback
 * registered last runs last. The rail needs that for
 * `PageStructure.containerItems`, where it adopts fof/forum-widgets-core's
 * side section out of the list. Registering first would mean looking for that
 * item before FoF had added it, and the forum would get a fourth column.
 */
app.initializers.add(
  'ernestdefoe-warren',
  () => {
    decorateRow();
    addRightRail();
    addSidebarToggle();
    addSortOptions();
    addPostVotes();
    addThreading();
    dontTranslateAvatars();
  },
  -100
);

export { default as extend } from './extend';
