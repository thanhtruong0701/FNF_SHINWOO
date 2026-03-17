"use strict";
const Utils = use("Utils");
const { transform } = require("camaro");
const DBService = use("DBService");
const oracledb = require("oracledb");
const Request = use("Request");
class APIController {
  async ReceiveOrderInfo({ request, response, auth }) {
    try {
      var p_language = request.header("accept-language", "ENG");
      var p_crt_by = "";
      const user = await auth.getUser();
      if (user) {
        p_crt_by = user.USER_ID;
      }
      const { data } = request.all();
      const d = new Date();
      console.log(`${d.toLocaleString()} ReceiveOrderInfo[/api/fnf/receive-order-info] data`, JSON.stringify(data));
      let rtn_data = [], para_order = [], para_color = [], para_material = []
      for (let i = 0; i < data.length; i++) {
        rtn_data.push({
          "brandgroup": data[i].brandGroup,
          "orderdate": data[i].orderDate,
          "orderno": data[i].orderNo
        })
        for (let j = 0; j < data[i].order.length; j++) {
          const order = [
            data[i].order[j].brandGroup,
            data[i].order[j].orderDate,
            data[i].order[j].orderNo,
            data[i].order[j].type,
            data[i].order[j].clothes,
            data[i].order[j].productYm,
            data[i].order[j].orderCode,
            data[i].order[j].orderName,
            data[i].order[j].yy,
            data[i].order[j].season,
            data[i].order[j].stylePoNo,
            data[i].order[j].goods,
            data[i].order[j].degree,
            data[i].order[j].sex,
            data[i].order[j].sellPrice,
            data[i].order[j].laundry,
            data[i].order[j].laundrycode,
            data[i].order[j].importName,
            data[i].order[j].country,
            data[i].order[j].vdCd,
            data[i].order[j].vdNm,
            data[i].order[j].kind,
            data[i].order[j].careQty,
            data[i].order[j].sumQty,
            data[i].order[j].sizeComment,
            data[i].order[j].memo,
            data[i].order[j].orderType,
            data[i].order[j].state,
            data[i].order[j].orderYn,
            data[i].order[j].brandName,
            data[i].order[j].stateName,
            data[i].order[j].safetyNo,
            data[i].order[j].goodsName,
            data[i].order[j].shName,
            data[i].order[j].definiteType,
            data[i].order[j].definiteCode,
            data[i].order[j].definiteCode2,
            data[i].order[j].fitCoatPants,
            data[i].order[j].fitType,
            data[i].order[j].fitTypeMin,
            data[i].order[j].fitTypeMax,
            data[i].order[j].fitType2,
            data[i].order[j].fitType2Min,
            data[i].order[j].fitType2Max,
            data[i].order[j].labelType,
            data[i].order[j].kindPrMode,
            data[i].order[j].sellPriceEng,
            data[i].order[j].sellPriceChn,
            data[i].order[j].sellPriceTwn,
            data[i].order[j].importNameEng,
            data[i].order[j].importNameChn,
            data[i].order[j].importNameTwn,
            data[i].order[j].itemName,
            data[i].order[j].itemNameEng,
            data[i].order[j].itemNameChn,
            data[i].order[j].itemNameTwn,
            data[i].order[j].vdNmEng,
            data[i].order[j].vdNmChn,
            data[i].order[j].vdNmTwn,
            data[i].order[j].certiBrand,
            data[i].order[j].certiClothes,
            data[i].order[j].certiSeqNum,
            data[i].order[j].certiName1,
            data[i].order[j].certiName2,
            data[i].order[j].certiName3,
            data[i].order[j].certiSafetyType1,
            data[i].order[j].certiSafetyType2,
            data[i].order[j].certiExecStd,
            data[i].order[j].certiGoodsQc,
            data[i].order[j].certiGoodsClass,
            data[i].order[j].factoryInfo,
            data[i].order[j].factoryName,
            data[i].order[j].factoryAddress,
            data[i].order[j].ifCheckDate,
            data[i].order[j].ifCloseDate,
            data[i].order[j].rfidYn,
            data[i].order[j].rfidLabelType,
            data[i].order[j].tagReceiveState,
            data[i].order[j].ifTagReceiveDate,
            data[i].order[j].sizeX,
            data[i].order[j].sizeY,
            data[i].order[j].sizeZ,
            data[i].order[j].sizeUnit,
            data[i].order[j].antenaYn,
            data[i].order[j].rfidLabelTypeName,
            data[i].order[j].ifExpectedDate,
            data[i].order[j].regId,
            data[i].order[j].regDt,
            data[i].order[j].manufacturerName,
            data[i].order[j].fillW,
            data[i].order[j].labelDescriptEn,
            data[i].order[j].labelDescriptCn,
            data[i].order[j].labelDescriptTw,
            data[i].order[j].mixrateTitle,
            data[i].order[j].countryCn,
            data[i].order[j].countryEn,
            data[i].order[j].countryTw,
            data[i].order[j].styleNameKr,
            data[i].order[j].styleNameEn,
            data[i].order[j].styleNameCn,
            data[i].order[j].kindEn,
            data[i].order[j].kindCn,
            data[i].order[j].zreqDeliveryDate,
            data[i].order[j].zstyleNo,
            data[i].order[j].zlabelComments,
            data[i].order[j].zmemo,
            data[i].order[j].zdegree,

            data[i].order[j].styleNo,
            data[i].order[j].custCode,
            data[i].order[j].custName,
            data[i].order[j].custNameEng,
            data[i].order[j].custNameChn,
            data[i].order[j].custNameTwn,
            data[i].order[j].inputMan,
            data[i].order[j].inputDate,
            data[i].order[j].modifier,
            data[i].order[j].modifyDate,
            data[i].order[j].updateYn,
            data[i].order[j].onlines,
            data[i].order[j].brand,
            data[i].order[j].orderCompany,
            data[i].order[j].cnt,
            data[i].order[j].labelDescript,
            data[i].order[j].labelFrontLang,
            data[i].order[j].labelBackLang,
            data[i].order[j].rfidCodeCreate
          ];

          para_order.push(order)
        }
        for (let k = 0; k < data[i].color.length; k++) {
          const color = [
            data[i].color[k].brandGroup,
            data[i].color[k].orderDate,
            data[i].color[k].orderNo,
            data[i].color[k].color,
            data[i].color[k].sizes,
            data[i].color[k].qty,
            data[i].color[k].brandGroupName,
            data[i].color[k].barcode,
            data[i].color[k].sizesChn,
            data[i].color[k].sizesEng,
            data[i].color[k].sizesTwn,
            data[i].color[k].colorEng,
            data[i].color[k].colorChn,
            data[i].color[k].colorTwn,
            data[i].color[k].fitType,
            data[i].color[k].fill,
            data[i].color[k].tagFill,
            data[i].color[k].sizesRing,
            data[i].color[k].sizesRingInner,
            data[i].color[k].printSizes,
            data[i].color[k].regId,
            data[i].color[k].regDt,
            data[i].color[k].chnMainColorNm,
            data[i].color[k].chnSubColorNm
          ];

          para_color.push(color)
        }
        for (let h = 0; h < data[i].material.length; h++) {
          const material = [
            data[i].material[h].brandGroup,
            data[i].material[h].orderDate,
            data[i].material[h].orderNo,
            data[i].material[h].num,
            data[i].material[h].gubun,
            data[i].material[h].material,
            data[i].material[h].mixRate,
            data[i].material[h].gubunEng,
            data[i].material[h].gubunChn,
            data[i].material[h].gubunTwn,
            data[i].material[h].materialEng,
            data[i].material[h].materialChn,
            data[i].material[h].materialTwn,
            data[i].material[h].color,
            data[i].material[h].teamCode,
            data[i].material[h].colorInfo,
            data[i].material[h].regId,
            data[i].material[h].regDt
          ];

          para_material.push(material)
        }
      }
      await DBService.callBulkProcClob(
        "fnf_insert_order",
        para_order,
        p_language,
        p_crt_by
      );
      await DBService.callBulkProcClob(
        "fnf_insert_color",
        para_color,
        p_language,
        p_crt_by
      );
      await DBService.callBulkProcClob(
        "fnf_insert_material",
        para_material,
        p_language,
        p_crt_by
      );
      return response.send({
        code: 200,
        timeStamp: new Date(),
        message: "성공",
        result: "S",
        data: rtn_data
      });
    } catch (e) {
      const d = new Date();
      console.error(`${d.toLocaleString()} ReceiveOrderInfo[/api/fnf/receive-order-info] Error`, e);
      return response.send({
        code: 400,
        timeStamp: new Date(),
        message: e.message,
        result: "F"
      });
    }
  }
  async ReturnOrderStatus({ request, response, auth }) {
    try {
      var p_language = request.header("accept-language", "ENG");
      var p_crt_by = "";
      const user = await auth.getUser();
      if (user) {
        p_crt_by = user.USER_ID;
      }
      const { data } = request.all();
      const para = [data.brandgroup, data.orderdate, data.orderno]
      const res = await DBService.callProcCursor("fnf_sel_order_status", para, p_language, p_crt_by);
      const d = new Date();
      console.log(`${d.toLocaleString()} ReturnOrderStatus[/api/fnf/return-order-status] input json`, data);
      if (res.length == 0) {
        console.log(`${d.toLocaleString()} ReturnOrderStatus[/api/fnf/return-order-status] return json(no order)`, {
          code: "200",
          timeStamp: new Date(),
          message: "성공",
          result: "S",
          data: {}
        });
        return response.send(
          {
            code: "200",
            timeStamp: new Date(),
            message: "성공",
            result: "S",
            data: {}
          }
        )
      } else {
        console.log(`${d.toLocaleString()} ReturnOrderStatus[/api/fnf/return-order-status] return json`, {
          code: 200,
          timeStamp: new Date(),
          message: "성공",
          result: "S",
          data: {
            brandGroup: data.brandgroup,
            orderDate: data.orderdate,
            orderNo: data.orderno,
            state: res[0].state
          }
        });
        return response.send(
          {
            code: "200",
            timeStamp: new Date(),
            message: "성공",
            result: "S",
            data: {
              brandGroup: data.brandgroup,
              orderDate: data.orderdate,
              orderNo: data.orderno,
              state: res[0].state
            }
          }
        )
      }
    }
    catch (e) {
      const d = new Date();
      console.error(`${d.toLocaleString()} ReturnOrderStatus[/aapi/fnf/return-order-status] Error`, e);
      return response.send({
        code: 400,
        timeStamp: new Date(),
        message: e.message,
        result: "F"
      });
    }
  }
  doesJsonObjectExist(jsonArray, targetObject) {
    const targetString = JSON.stringify(targetObject);

    for (let obj of jsonArray) {

      const objString = JSON.stringify(obj);
      if (objString === targetString) {
        return true;
      }
    }

    return false;
  }

  async ReceiveRFIDInfo({ request, response, auth }) {
    try {
      var p_language = request.header("accept-language", "ENG");
      var p_crt_by = "";
      const user = await auth.getUser();
      if (user) {
        p_crt_by = user.USER_ID;
      }
      const { data } = request.all();
      let rtn_data = [], para_rfid = []
      const d = new Date();
      console.log(`${d.toLocaleString()} ReceiveRFIDInfo[/api/fnf/receive-rfid-info] data.length`, data.length);
      for (let i = 0; i < data.length; i++) {
        if (!this.doesJsonObjectExist(rtn_data, { brandgroup: data[i].brandgroup, orderdate: data[i].orderdate, orderno: data[i].orderno })) {
          rtn_data.push({
            "brandgroup": data[i].brandgroup,
            "orderdate": data[i].orderdate,
            "orderno": data[i].orderno
          })
        }
        const rfid = [
          data[i].ifno,
          data[i].ifseq,
          data[i].ifgubun,
          data[i].brandgroup,
          data[i].orderdate,
          data[i].orderno,
          data[i].color,
          data[i].sizes,
          data[i].rfidcd,
          data[i].serialcd,
          data[i].rfidbrand,
          data[i].ordercompany
        ];
        para_rfid.push(rfid)
        if (i > 0 && i % 200 == 0) {
          console.log(`${d.toLocaleString()} ReceiveRFIDInfo[/api/fnf/receive-rfid-info] para_rfid.length`, para_rfid.length);
          await DBService.callBulkProcClob("fnf_insert_s_rfid", para_rfid, p_language, p_crt_by);
          para_rfid = [];
        } else if (i == data.length - 1) {
          console.log(`${d.toLocaleString()} ReceiveRFIDInfo[/api/fnf/receive-rfid-info] para_rfid.length`, para_rfid.length);
          await DBService.callBulkProcClob("fnf_insert_s_rfid", para_rfid, p_language, p_crt_by);
        }
      }
      return response.send({
        code: 200,
        timeStamp: new Date(),
        message: "성공",
        result: "S",
        data: rtn_data
      });
    } catch (e) {
      const d = new Date();
      console.error(`${d.toLocaleString()} ReceiveRFIDInfo[/api/fnf/receive-rfid-info] Error`, e);
      return response.send({
        code: 400,
        timeStamp: new Date(),
        message: e.message,
        result: "F"
      });
    }
  }
  async SendRFIDInfo({ request, response, auth }) {
    try {
      var p_language = request.header("accept-language", "ENG");
      var p_crt_by = "";
      const user = await auth.getUser();
      if (user) {
        p_crt_by = user.USER_ID;
      }
      const { data } = request.all();
      let para_rfid = [data.brandgroup, data.orderdate, data.orderno];
      const res = await DBService.callProcCursor("fnf_sel_r_rfid", para_rfid, p_language, p_crt_by);
      //await DBService.callProcCursor("fnf_upd_r_rfid", para_rfid, p_language, p_crt_by);
      if (res.length == 0) {
        return response.send({
          code: 200,
          timeStamp: new Date(),
          message: "조회할 대상이 없습니다.",
          result: "F",
          data: []
        });
      }
      const d = new Date();
      console.log(`${d.toLocaleString()} SendRFIDInfo[/api/fnf/send-rfid-info] success. Rows: ${res.length}`, res);
      return response.send({
        code: 200,
        timeStamp: new Date(),
        message: "성공",
        count: res.length,
        result: "S",
        data: res
      });
    } catch (e) {
      const d = new Date();
      console.error(`${d.toLocaleString()} SendRFIDInfo[/api/fnf/send-rfid-info] Error`, e);
      return response.send({
        code: 400,
        timeStamp: new Date(),
        message: e.message,
        result: "F"
      });
    }
  }
  async SendRFIDInfo5000({ request, response, auth }) {
    try {
      var p_language = request.header("accept-language", "ENG");
      var p_crt_by = "";
      const user = await auth.getUser();
      if (user) {
        p_crt_by = user.USER_ID;
      }

      const res = await DBService.callProcCursor("fnf_sel_r_rfid_5000", ['NO-PARAM'], p_language, p_crt_by);

      if (res.length == 0) {
        return response.send({
          code: 200,
          timeStamp: new Date(),
          message: "조회할 대상이 없습니다.",
          result: "F",
          data: []
        });
      }

      const para_rfid = [res[res.length - 1].PK];
      await DBService.callProcCursor("fnf_upd_r_rfid_5000", para_rfid, p_language, p_crt_by);
      const d = new Date();
      console.log(`${d.toLocaleString()} SendRFIDInfo2[/api/fnf/send-rfid-info2] success. Rows: ${res.length}`, res);
      return response.send({
        code: 200,
        timeStamp: new Date(),
        message: "성공",
        count: res.length,
        result: "S",
        data: res
      });
    } catch (e) {
      const d = new Date();
      console.error(`${d.toLocaleString()} SendRFIDInfo2[/api/fnf/send-rfid-info2] Error`, e);
      return response.send({
        code: 400,
        timeStamp: new Date(),
        message: e.message,
        result: "F"
      });
    }
  }
  async SendFLTOrderInfo5000({ request, response, auth }) {
    try {
      var p_language = request.header("accept-language", "ENG");
      var p_crt_by = "";
      const user = await auth.getUser();
      if (user) {
        p_crt_by = user.USER_ID;
      }

      const res = await DBService.callProcCursor("fnf_sel_if_r_fltorder_5000", ['NO-PARAM'], p_language, p_crt_by);

      if (res.length == 0) {
        return response.send({
          code: 200,
          timeStamp: new Date(),
          message: "조회할 대상이 없습니다.",
          result: "F",
          data: []
        });
      }

      const para_rfid = [res[res.length - 1].PK];
      await DBService.callProcCursor("fnf_upd_if_r_fltorder_5000", para_rfid, p_language, p_crt_by);
      const d = new Date();
      console.log(`${d.toLocaleString()} SendFLTOrderInfo2[/api/fnf/send-fltorder-info2] success. Rows: ${res.length}`, res);
      return response.send({
        code: 200,
        timeStamp: new Date(),
        message: "성공",
        count: res.length,
        result: "S",
        data: res
      });
    } catch (e) {
      const d = new Date();
      console.error(`${d.toLocaleString()} SendFLTOrderInfo2[/api/fnf/send-fltorder-info2] Error`, e);
      return response.send({
        code: 400,
        timeStamp: new Date(),
        message: e.message,
        result: "F"
      });
    }
  }
}
module.exports = APIController;
