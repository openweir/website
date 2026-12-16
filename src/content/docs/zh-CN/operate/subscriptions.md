---
slug: zh-CN/operate/subscriptions
title: 订阅
description: 每个套餐用哪些服务器、订阅格式和一键导入。
sidebar:
  order: 5
---

## 谁用哪些服务器

节点与线路 → 订阅下发：

- **节点规则**：哪些套餐和用户能看到哪些节点。预置规则让所有套餐看到全部节点，可以按套餐收窄
- **固定分配**：把用户固定到特定服务器，每台服务器有名额上限
- **分流策略**：客户的客户端收到的分流，见[分流与订阅模板](/zh-CN/operate/routing-and-templates/)
- **订阅模板**：每种客户端格式收到的配置，可以修改
- **订阅预览**：查看某个用户在某个客户端上收到的确切内容

节点名称由 节点与线路 → 节点管理 → 节点命名 里的模板生成。

## 格式

面板根据请求的客户端，或链接里带模板 ID 的 `?target=`，选择格式（[怎么选模板](/zh-CN/operate/routing-and-templates/#请求用哪个模板)）：

- Clash 和 mihomo（Stash 也用它）
- sing-box 1.12 及以上
- Surge、Loon、Quantumult X 和 Shadowrocket
- 纯分享链接列表
- OpenWeir 应用

客户端用不了的节点不会出现在它的配置里。

## 一键导入

用户端提供按钮，直接打开 OpenWeir、Clash Verge Rev 和 Clash Party、Shadowrocket、Surge、Stash、sing-box 和 Hiddify，并填好订阅。客户的订阅可用且有链接，并且客户端以这些名称之一出现在你的客户端下载列表里（设置 → 站点设置 → 客户端下载）时，才会显示对应按钮。OpenWeir 的按钮打开一个带你站点名称的 [`openweir://install-config` 链接](/zh-CN/guide/links/)。

## 客户的订阅

用户与账务 → 订阅管理。可以发放或编辑订阅、重置链接，查看流量、设备、最近的链接访问和下发的节点，以及把用户从某台服务器迁走。
