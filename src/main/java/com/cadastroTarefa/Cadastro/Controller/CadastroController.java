package com.cadastroTarefa.Cadastro.Controller;

import java.util.List;

import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.cadastroTarefa.Cadastro.Service.CadastroService;
import com.cadastroTarefa.Cadastro.modelis.Cadastro;

@RestController
@RequestMapping("/cadastro")

public class CadastroController {

	private final CadastroService service;

	public CadastroController(CadastroService service) {
		this.service = service;
	}

	@GetMapping
	public List<Cadastro> findAll() {
		return service.findAll();
	}

	@GetMapping("/{id}")
	public Cadastro findById(@PathVariable Long id) {
		return service.findById(id);
	}

	@PutMapping("/{id}")
	public Cadastro atualizarCadastro(@RequestBody Cadastro cadastro, @PathVariable Long id) {
		Cadastro cadastroExistente = service.findById(id);
		if (cadastroExistente == null) {
			return null;
		}

		cadastroExistente.setDescricao(cadastro.getDescricao());
		cadastroExistente.setConcluidas(cadastro.getConcluidas());
		cadastroExistente.setTitulo(cadastro.getTitulo());

		return service.save(cadastroExistente);
	}

	@PostMapping
	public Cadastro save(@RequestBody Cadastro cadastro) {
		return service.save(cadastro);
	}

	@DeleteMapping("/{id}")
	public void deleteById(@PathVariable Long id) {
		service.deleteById(id);
	}
}
