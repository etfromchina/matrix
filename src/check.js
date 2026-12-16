import {readPacks} from './content.js'
import {buildMap} from './places.js'

const {places, cities} = buildMap(readPacks())
console.log(cities.size + ' 个街区，' + places.size + ' 个地点，连接检查通过。')
