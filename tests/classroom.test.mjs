import test from 'node:test';
import assert from 'node:assert/strict';
import {classroom} from '../pages/classroom.js';
const lesson={id:'l',title:'Dart',teaching_hour:1},activity={id:'a',kind:'quick_check',prompt:'Question',options:['A','B']},release={id:'r',session_id:'s',activity_id:'a'};
const ctx={state:{},data:{lessons:[lesson],releases:[release],activities:[activity],attendance:[{session_id:'s',student_id:'u'}],attempts:[{release_id:'r',student_id:'u'}]},liveSession:()=>({id:'s',lesson_id:'l'}),selectedRelease:()=>release,myAttendance:()=>true,title:(_,b)=>b,isFaculty:()=>true,A:String,E:String,getActivityForLesson:()=>[activity],day:()=>'',rowName:()=> 'Student',topicIsUnlocked:()=>true,studentActivity:()=> 'Student activity'};
test('faculty live classroom displays recorded attempts',()=>assert.match(classroom(ctx),/1 recorded attempt\(s\)/));
test('joined student can see released activity',()=>assert.match(classroom({...ctx,isFaculty:()=>false}),/Student activity/));
