import NodeCache from "node-cache";

export const cache = new NodeCache({ stdTTL: 300 })
export const deleteCacheByPrefix = (prefix: string) => {
    const keys = cache.keys().filter((key) => key.startsWith(prefix))
    if (keys.length > 0) {
        cache.del(keys)
    }
}