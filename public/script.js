async function a() {

    const reqdata = new URLSearchParams({ x: 10 });

    const res = await fetch('http://localhost/test?' + reqdata, {
        method: 'GET'
    });
    const resdata = await res.json();
    alert(resdata.msg);
}

async function b() {

    const reqdata = JSON.stringify({ x: 10 });

    const res = await fetch('http://localhost/test', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: reqdata

    });
    const resdata = await res.json();
    alert(resdata.msg);
}

 async function c() {

    const reqdata = JSON.stringify({ x: 10 });

    const res = await fetch('http://localhost/test/1', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: reqdata

    });
    const resdata = await res.json();
    alert(resdata.msg);

}

async function d() {

    const res = await fetch('http://localhost/test/1' , {
        method: 'DELETE'
    });
    const resdata = await res.json();
    alert(resdata.msg);
}