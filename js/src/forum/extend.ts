import Extend from 'flarum/common/extenders';
import Discussion from 'flarum/common/models/Discussion';
import Post from 'flarum/common/models/Post';

/*
 * The fields extend.php contributes to the discussion payload.
 *
 * Declaring them on the model is what makes `discussion.warrenScore()` work.
 * Without this they sit in the JSON, correct and complete, and stay invisible
 * to every component that asks for them — a whole feature that looks unwired
 * because nobody told the model the data had arrived.
 */
export default [
  new Extend.Model(Discussion)
    .attribute('warrenScore')
    .attribute('warrenRank')
    .attribute('warrenUserVote')
    .attribute('warrenImage')
    .attribute('warrenExcerpt')
    // The reply order and a depth per post, for the whole discussion at once.
    .attribute('warrenThread'),

  // The same, for a comment. A post has no denormalised score column, so the
  // number is two counted aggregates the frontend subtracts.
  new Extend.Model(Post) //
    .attribute('warrenUpvotes')
    .attribute('warrenDownvotes')
    .attribute('warrenUserVote')
    .attribute('warrenCanVote'),
];
