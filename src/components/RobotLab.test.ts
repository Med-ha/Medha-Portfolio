import {findRoute} from './RobotLab';
test('A* finds a shortest route with no obstacles and handles blocked routes',()=>{
 const a=findRoute(56,20,new Set(),'astar');
 const d=findRoute(56,20,new Set(),'dijkstra');
 expect(a.path[0]).toBe(56);expect(a.path[a.path.length-1]).toBe(20);
 expect(a.path.length).toBe(d.path.length);
 expect(a.visited.size).toBeLessThanOrEqual(d.visited.size);
 expect(findRoute(0,2,new Set([1,11]),'astar').path).toEqual([]);
});
