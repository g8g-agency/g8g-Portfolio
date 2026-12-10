import * as migration_20261204_134724 from './20261204_134724';
import * as migration_20261204_141236 from './20261204_141236';
import * as migration_20261205_005400 from './20261205_005400';
import * as migration_20261207_134933_add_blog_categories_and_posts from './20261207_134933_add_blog_categories_and_posts';
import * as migration_20261209_add_posts_featured_image from './20261209_add_posts_featured_image';
import * as migration_20261210_add_posts_show_table_of_contents from './20261210_add_posts_show_table_of_contents';

export const migrations = [
  {
    up: migration_20261204_134724.up,
    down: migration_20261204_134724.down,
    name: '20261204_134724',
  },
  {
    up: migration_20261204_141236.up,
    down: migration_20261204_141236.down,
    name: '20261204_141236',
  },
  {
    up: migration_20261205_005400.up,
    down: migration_20261205_005400.down,
    name: '20261205_005400',
  },
  {
    up: migration_20261207_134933_add_blog_categories_and_posts.up,
    down: migration_20261207_134933_add_blog_categories_and_posts.down,
    name: '20261207_134933_add_blog_categories_and_posts'
  },
  {
    up: migration_20261209_add_posts_featured_image.up,
    down: migration_20261209_add_posts_featured_image.down,
    name: '20261209_add_posts_featured_image',
  },
  {
    up: migration_20261210_add_posts_show_table_of_contents.up,
    down: migration_20261210_add_posts_show_table_of_contents.down,
    name: '20261210_add_posts_show_table_of_contents',
  },
];
