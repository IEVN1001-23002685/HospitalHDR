<?php

test('home page returns 200', function () {
    $response = $this->get('/');
    $response->assertStatus(200);
});

test('quienes-somos returns 200', function () {
    $response = $this->get('/quienes-somos');
    $response->assertStatus(200);
});

test('servicios returns 200', function () {
    $response = $this->get('/servicios');
    $response->assertStatus(200);
});

test('directorio-medico returns 200', function () {
    $response = $this->get('/directorio-medico');
    $response->assertStatus(200);
});

test('directorio-medico with slug returns 200', function () {
    $response = $this->get('/directorio-medico/raul-hernandez-centeno');
    $response->assertStatus(200);
});

test('farmacia returns 200', function () {
    $response = $this->get('/farmacia');
    $response->assertStatus(200);
});

test('politica-privacidad returns 200', function () {
    $response = $this->get('/politica-privacidad');
    $response->assertStatus(200);
});

test('terminos-condiciones returns 200', function () {
    $response = $this->get('/terminos-condiciones');
    $response->assertStatus(200);
});

test('gone url returns 410', function () {
    $response = $this->get('/directorio-mdico-4');
    $response->assertStatus(410);
});

test('unknown route returns 404', function () {
    $response = $this->get('/esta-ruta-no-existe');
    $response->assertStatus(404);
});
