package com.cadastroTarefa.Cadastro.Interface;

import org.springframework.data.jpa.repository.JpaRepository;

import com.cadastroTarefa.Cadastro.modelis.Cadastro;

public interface CadastroRepository extends JpaRepository<Cadastro, Long> {

}
