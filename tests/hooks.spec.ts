import {test} from "@playwright/test"

//beforeAll() hooks
test.beforeAll(async ()=>{
    console.log("Read Excel")
    console.log("Connect to DB")
    console.log("Generate test data")
})
test('Add user',async()=>
{
   console.log("Add User")
})
test('Edit user',async()=>
{
   console.log("Edit User")
})
test('Delete user',async()=>
{
   console.log("Delete User")
})

//beforEach() hooks
test.beforeEach(async ()=>{
    console.log("Launch browser")
    console.log("Open Application")
    console.log("Login")
})
test('Add user',async()=>
{
   console.log("Add User")
})
test('Edit user',async()=>
{
   console.log("Edit User")
})
test('Delete user',async()=>
{
   console.log("Delete User")
})

//afterEach() hooks
test.beforeEach(async ()=>{
    console.log("Logout")
    console.log("Close browser")
})
test('Add user',async()=>
{
   console.log("Add User")
})
test('Edit user',async()=>
{
   console.log("Edit User")
})
test('Delete user',async()=>
{
   console.log("Delete User")
})

//afterAll() hooks
test.beforeAll(async ()=>{
    console.log("Disconnect DB")
    console.log("Delete temporary test data")
    console.log("Generate HTML report")
})
test('Add user',async()=>
{
   console.log("Add User")
})
test('Edit user',async()=>
{
   console.log("Edit User")
})
test('Delete user',async()=>
{
   console.log("Delete User")
})