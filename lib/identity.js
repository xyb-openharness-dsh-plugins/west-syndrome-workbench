/**
 * 身份常量：插件 id、API 前缀、数据根目录名、UI 入口（West 综合征 / 婴儿癫痫痉挛 · 小痉宝 WestPal · 罕见病 #86 / 国家目录 #509）。
 * `PLUGIN_ID` 必须与 cordis.patch.yml 的 insert id 一致（west-syndrome-main）。
 * `API_PREFIX` 必须为包名 slug（west-syndrome-workbench）子串，保证路由同源不碰撞。
 */
export const PLUGIN_ID = 'west-syndrome-main'
export const PACKAGE_NAME = '@xyb-community/west-syndrome-workbench'
export const API_PREFIX = 'west-syndrome'
export const HOME_DIR = 'west-syndrome'
export const DB_FILE = 'west_syndrome_workbench.sqlite'
export const UI_ENTRY = 'index.html'
export const DEV_PORT = 7864
