create database bd_RPG;
use bd_RPG;
drop database bd_RPG;

CREATE TABLE tb_raca (
    id_raca INT AUTO_INCREMENT PRIMARY KEY,
    nome varchar(50) not null,
    bonus_forca int default 0,
    bonus_defesa int default 0,
    bonus_mana int default 0,
    bonus_velocidade int default 0,
    bonus_carisma int default 0,
    altura_maxima decimal(3,2),
    imagem_url varchar(255)
);

insert into tb_raca (nome, bonus_forca, bonus_defesa, bonus_mana, bonus_velocidade, bonus_carisma, altura_maxima, imagem_url)
values
('Humano', 2, 0, 0, 0, 0, null, 'url_humano'),
('Anao', 0, 2, 0, 0, 0, 1.50, 'url_anao'),
('Bruxa', 0, 0, 2, 0, 0, null, 'url_bruxa'),
('Fada', 0, 0, 0, 0, 2, 1.00, 'url_fada');

select * from tb_raca;
drop table tb_raca;


create table tb_atributos(
	id_atributos int primary key auto_increment not null,
    atr_forca int not null check(atr_forca >= 0), 
    atr_velocidade int not null check(atr_velocidade >= 0), 
    atr_def int not null check(atr_def >= 0),
    atr_mana int not null check(atr_mana >= 0),
    atr_carisma int not null check(atr_carisma >= 0)
);

select * from tb_atributos;
drop table tb_atributos;

create table tb_personagem(
	id_personagem int primary key auto_increment not null,
    nome_perso varchar (50) not null,
    idade_perso int not null,
    sexo_perso enum ("Masculino", "Feminino"),
    fk_id_raca int not null,
    fk_id_atributo int not null,
	foreign key (fk_id_raca) references tb_raca(id_raca),
    foreign key (fk_id_atributo) references tb_atributos(id_atributos)
);

select * from tb_personagem;
drop table tb_personagem;

