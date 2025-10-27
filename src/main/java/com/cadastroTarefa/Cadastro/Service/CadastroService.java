package com.cadastroTarefa.Cadastro.Service;

import java.util.List;

import org.springframework.stereotype.Service;

import com.cadastroTarefa.Cadastro.Interface.CadastroRepository;
import com.cadastroTarefa.Cadastro.modelis.Cadastro;

@Service
public class CadastroService {

	private final CadastroRepository service;

	public CadastroService(CadastroRepository service) {
		this.service = service;
	}

	public List<Cadastro> findAll() {
		return service.findAll();
	}

	public Cadastro findById(Long id) {
		return service.findById(id).orElse(null);
	}

	public Cadastro save(Cadastro cadastro) {
		return service.save(cadastro);
	}
	
	public void deleteById(Long id) {
		service.deleteById(id);
	}
}
