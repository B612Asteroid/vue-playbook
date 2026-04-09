# vue-playbook

## 목적

이 프로젝트는 vue에 대한 기초가 어느정도 있다는 가정하에,
vue에 대한 구조적 판단 기준을 정리하는 것을 목적으로 한다.

## 이 Playbook에서 다루는 것들

이 Playbook에서는 ref, computed() 등 vue 입문에 관한 지식은 다루지 않는다.
이 문서에서는 API 호출부에 대해서 다루지 않는다.

실제로 이 교본에서는 다음에 대해 공유하고 학습하고자 한다.

- 컴포넌트 분리 기준
- composables / (provide & inject) / store 사용에 대한 판단 기준
- computed()의 사용과 ref() + watch()의 사용에 대한 판단 기준
- 실제로 많이 사용되는 라이브러리와 그 역할

등, vue의 실 사용과 더 나은 코드를 만들기 위한 방법에 대해 다루고자 한다.

## 대상 독자

이 교본에 대한 학습을 진행하기 위해 다음 내용들이 선행되어야 한다.

- vue 기초(ref, watch, computed 등)
- vue lifecycle 기본(onMounted, onBeforeUnMounted, onUpdated 등)
- 부모 - 자식간의 데이터 연결(props, emits)

## 진행 순서

이 Playbook은 Vue API를 설명하는 문서가 아니라,
실제 프로젝트에서 Vue를 사용할 때 필요한 판단 기준을 정리하는 문서다.

권장 진행 순서는 다음과 같다.

1. 컴포넌트의 책임과 분리 기준
2. 반응성과 상태의 경계
3. composable의 역할과 한계
4. provide / inject vs store
5. 비동기 흐름과 상태 관리
6. 실무 라이브러리와 구조적 위치
