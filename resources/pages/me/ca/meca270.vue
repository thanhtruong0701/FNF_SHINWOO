<template>
  <v-container fluid v-resize="onResize">
    <v-card class="px-5 py-3 mb-3">
      <v-row dense>
        <v-col md="1">
          <BaseDatePicker v-model="dateFrom" :label="$t('from_date')" :pretoday="6" />
        </v-col>
        <v-col md="1">
          <BaseDatePicker v-model="dateTo" :label="$t('to_date')" today />
        </v-col>
        <v-col md="3">
          <BaseSelect multiple clearable :label="$t('casting_line')" item-value="PK" item-text="LINE_NAME" :lstData="castingLineList" v-model="lstCastingLine" />
        </v-col>
        <v-col md="1">
          <BaseSelect :label="$t('shift')" item-value="CODE" item-text="NAME" :lstData="shiftList" v-model="lstShift" :text_all="$t('all')" />
        </v-col>
        <v-col md="2" class="d-flex align-end justify-end" style="color: red">
          <b>{{ `${$t("total_none_work_time")}: ${new Intl.NumberFormat().format(this.lbSumNWT)} ${$t("minutes")}` }}</b>
        </v-col>
        <v-col md="4">
          <div class="d-flex justify-end">
            <BaseButton icon_type="cloud_down" @onclick="onAction('load_data')" />
            <BaseButton icon_type="search" @onclick="onAction('search')" />
            <BaseButton icon_type="excel" :btn_text="$t('excel_1')" @onclick="onAction('excel1')" />
            <BaseButton icon_type="excel" :btn_text="$t('excel_2')" @onclick="onAction('excel2')" />
          </div>
        </v-col>
      </v-row>
    </v-card>
    <v-card class="px-5 py-3 mb-3">
      <v-row dense>
        <v-col md="2">
          <BaseSelect :label="$t('none_work_type_group')" item-value="PK" item-text="GRP_NAME" :lstData="noneWorkTypeGroupList" v-model="lstNoneWorkTypeGroup" />
        </v-col>
        <v-col md="7">
          <v-slide-group show-arrows v-model="lstNoneWorkType">
            <v-slide-item v-for="item in noneWorkTypeList" :key="item.PK" :value="item.PK" v-slot="{ active, toggle }">
              <v-btn depressed small class="mx-2" :color="active ? currentTheme : ''" :class="active ? currentTextColor : ''" @click="toggle">{{ item.TYPE_NAME }}</v-btn>
            </v-slide-item>
          </v-slide-group>
        </v-col>
        <v-col md="3" class="d-flex justify-end">
          <BaseButton icon_type="set" @onclick="onAction('set')" />
          <BaseButton icon_type="save" @onclick="onAction('save')" />
          <BaseButton icon_type="clear" :btn_text="$t('clear_none_work_reason')" @onclick="onAction('clear_none_work_reason')" />
        </v-col>
      </v-row>
    </v-card>
    <v-row dense>
      <v-col md="12">
        <BaseGridView
          ref="grdD"
          :header="headerGrdD"
          :max_height="heightGrdD"
          :multiselect="true"
          :autoresize="true"
          :autocheckbox="false"
          selectionmode="multiplerows"
          @setDataSource="onAfterLoad"
          sel_procedure="LG_SEL_MECA270_NOCACHE"
          upd_procedure="LG_UPD_MECA270"
          :filter_paras="[dateFrom, dateTo, lstCastingLine, lstShift]"
          :update_paras="['PK', 'TLG_PB_LINE_PK', 'WORK_DATE', 'NWT_GRP_PK', 'NWT_PK', 'FR_DT', 'FR_TIME', 'CAV_CAV1', 'CAV_CAV2', 'CAV_CAV3', 'CAV_CAV4', 'POS_GATE', 'POS_FLOW', 'POS_BOSS', 'POS_BALL', 'POS_BODY', 'POS_OTHER', 'DESCRIPTION']"
        />
      </v-col>
    </v-row>
  </v-container>
</template>

<script>
import moment from "moment";
export default {
  layout: "default",
  middleware: "user",

  components: {},

  props: {
    date_from: {
      type: [String],
      default: null,
    },
    date_to: {
      type: [String],
      default: null,
    },
    shift: {
      type: [String],
      default: null,
    },
  },

  data: () => ({
    headerGrdD: [],

    date: "",
    try_out_x: null,
    try_out_y: null,
    plan_down_time: null,

    dateFrom: null,
    dateTo: null,
    lstCastingLine: localStorage.getItem("meca270_lstCastingLine") ? localStorage.getItem("meca270_lstCastingLine").split(",").map(Number) : [],
    lstShift: null,
    lstNoneWorkTypeGroup: null,
    lstNoneWorkType: null,
    castingLineList: [],
    shiftList: [],
    noneWorkTypeGroupList: [],
    noneWorkTypeList: [],
    noneWorkTypeListOriginal: [],

    lbSumNWT: 0,
  }),

  watch: {
    date_from: {
      immediate: true,
      handler(val) {
        this.dateFrom = val;
      },
    },

    date_to: {
      immediate: true,
      handler(val) {
        this.dateTo = val;
      },
    },

    shift: {
      immediate: true,
      handler(val) {
        this.lstShift = val;
      },
    },

    lstCastingLine(val) {
      localStorage.setItem("meca270_lstCastingLine", val);
    },

    lstNoneWorkTypeGroup(val) {
      if (val) {
        this.noneWorkTypeList = this.noneWorkTypeListOriginal.filter((item) => item.TLG_PR_NONE_WORK_TYPE_GRP_PK == val);
      }
    },
  },

  async created() {
    await this.initDataList();
    await this.initHeader();
  },

  mounted() {},

  computed: {
    user() {
      return this.$store.getters["auth/user"];
    },
    heightGrdD() {
      return this.windowHeight * 0.6;
    },
  },

  methods: {
    async onAction(action) {
      switch (action) {
        case "load_data":
          this.loadData();
          break;
        case "search":
          await this.$refs.grdD.loadData();
          break;
        case "excel1":
          this.onReport1("xlsx");
          break;
        case "excel2":
          this.onReport2("xlsx");
          break;
        case "set":
          if (this.lstNoneWorkType) {
            await this.$refs.grdD.setCellSelected("NWT_GRP_PK", this.lstNoneWorkTypeGroup);
            await this.$refs.grdD.setCellSelected("NWT_PK", this.lstNoneWorkType);
            await this.$refs.grdD.saveData();
          } else {
            this.showNotification("danger", this.$t("please_select_none_work_type"));
          }
          break;
        case "save":
          this.$refs.grdD.saveData();
          break;
        case "clear_none_work_reason":
          await this.$refs.grdD.setCellSelected("NWT_GRP_PK", null);
          await this.$refs.grdD.setCellSelected("NWT_PK", null);
          await this.$refs.grdD.saveData();
          break;
      }
    },

    async onReport1(type) {
      let report = "rpt_meca270_1";
      try {
        this._ExcelSaveAs(
          await this.$axios.$get("/dso/makereport", {
            responseType: "blob",
            params: {
              template: "report/me/ca/" + report + ".xlsx",
              excel: JSON.stringify([
                {
                  sheet: 1,
                  insertRange: [
                    {
                      range: "A1:F3",
                      proc: "LG_RPT_MECA270_M",
                      params: [this.dateFrom, this.dateTo],
                    },
                  ],
                  insertRows: [
                    {
                      startRow: 6,
                      proc: "LG_RPT_MECA270_D",
                      params: [this.dateFrom, this.dateTo, this.lstCastingLine, this.lstShift],
                    },
                  ],
                },
              ]),
              convert: type,
            },
          }),
          report + "." + type
        );
      } catch (e) {
        this.showNotification("danger", this.$t("fail_to_export_report"), "", 4000);
      }
    },

    async onReport2(type) {
      let report = "rpt_meca270_2";
      try {
        this._ExcelSaveAs(
          await this.$axios.$get("/dso/makereport", {
            responseType: "blob",
            params: {
              template: "report/me/ca/" + report + ".xlsx",
              excel: JSON.stringify([
                {
                  sheet: 1,
                  insertRange: [
                    {
                      range: "A1:X3",
                      proc: "LG_RPT_MECA270_M",
                      params: [this.dateFrom, this.dateTo],
                    },
                  ],
                  insertRows: [
                    {
                      startRow: 7,
                      proc: "LG_RPT_MECA270_D_2",
                      params: [this.dateFrom, this.dateTo, this.lstCastingLine, this.lstShift],
                    },
                  ],
                },
              ]),
              convert: type,
            },
          }),
          report + "." + type
        );
      } catch (e) {
        this.showNotification("danger", this.$t("fail_to_export_report"), "", 4000);
      }
    },

    async onAfterLoad() {
      setTimeout(() => {
        this.lbSumNWT = this.$refs.grdD.getDataSource().reduce((n, { NONE_WORK_TIME }) => n + NONE_WORK_TIME, 0);

        console.log();
      }, 1000);
    },

    async loadData() {
      this.date = this.dateFrom;
      while (this.date <= this.dateTo) {
        let data = await this._callProcedure("mes_sel_meca030_v2", [this.date], "Y");
        this.try_out_x = await this._callProcedure("MECA030_CASTING_OPERATION_RATE_TR", [this.date, "X"]);
        this.try_out_y = await this._callProcedure("MECA030_CASTING_OPERATION_RATE_TR", [this.date, "Y"]);
        this.plan_down_time = await this._callProcedure("MES_SEl_PLAN_DOWN_TIME", [this.date]);
        data = _.groupBy(data, "machine_id");
        let nextDay = moment(this.date).add(1, "days").format("YYYYMMDD");
        let data2 = await this._callProcedure("mes_sel_meca030_v3", [nextDay], "Y");
        data2 = _.groupBy(data2, "machine_id");

        let datas = JSON.parse(JSON.stringify(this.calculateArray(data)));
        let datas2 = JSON.parse(JSON.stringify(this.calculateArray(data2)));

        // console.log(datas);
        // console.log(datas2);

        let allData = [];

        try {
          await datas.forEach((item, index) => {
            if (datas2.length && index < datas2.length) {
              allData.push([...item, ...datas2[index]]);
            } else {
              allData.push([...item]);
            }
          });
        } catch (error) {
          console.log(error);
          this.showNotification("danger", moment(this.date).format("YYYY-MM-DD") + " " + this.$t("there_was_sync_data_problem"));
          this.date = moment(this.date).add(1, "days").format("YYYYMMDD");
          continue;
        }

        // console.log(allData);
        // this.date = moment(this.date).add(1, "days").format("YYYYMMDD");
        // continue;

        var newDatas = [];
        for (let i = 0; i < allData.length; i++) {
          newDatas = [...newDatas, []];
          for (let j = 0; j < allData[i].length; j++) {
            for (let k = 0; k < allData[i][j].length; k++) {
              if (allData[i][j][k].min == 60) {
                allData[i][j][k].hh = allData[i][j][k].hh == 23 ? 0 : allData[i][j][k].hh + 1;
                allData[i][j][k].min = 0;
              }

              time = String(allData[i][j][k].hh).padStart(2, "0") + String(allData[i][j][k].min).padStart(2, "0");

              newDatas[i].push({
                machine_id: allData[i][j][k].machine_id,
                type: allData[i][j][k].type,
                shift: time >= "0801" && time <= "2000" ? "X" : "Y",
                work_date: this.date,
                yyyymmdd: time >= "0801" && time <= "2359" ? this.date : nextDay,
                hh: allData[i][j][k].hh,
                min: allData[i][j][k].min,
              });
            }
          }
        }

        // console.log(newDatas);
        // this.date = moment(this.date).add(1, "days").format("YYYYMMDD");
        // continue;

        var keyType = "NON-OPERATING",
          machine_id = "",
          time = "",
          frDate = "",
          frTime = "",
          toDate = "",
          toTime = "";
        for (let i = 0; i < newDatas.length; i++) {
          for (let j = 0; j < newDatas[i].length; j++) {
            time = `${String(newDatas[i][j].hh).padStart(2, "0")}:${String(newDatas[i][j].min).padStart(2, "0")}`;
            if (j == 0) {
              machine_id = `C${String(newDatas[i][j].machine_id).padStart(2, "0")}`;

              if (newDatas[i][j].type == keyType) {
                frDate = newDatas[i][j].yyyymmdd;
                frTime = time;
              }
            } else if (j > 0 && j < newDatas[i].length - 1) {
              if (newDatas[i][j].type == keyType && newDatas[i][j - 1].type != keyType) {
                frDate = newDatas[i][j].yyyymmdd;
                frTime = time;
              } else if (newDatas[i][j].type == keyType && newDatas[i][j + 1].type != keyType) {
                toDate = newDatas[i][j].yyyymmdd;
                toTime = time;
                this.insertData(machine_id, newDatas[i][j].shift, newDatas[i][j].work_date, frDate, frTime, toDate, toTime, newDatas[i][j].type, "Y");
              }

              if (newDatas[i].length > 719 && time == "20:00" && newDatas[i][j].type == keyType && newDatas[i][j - 1].type == keyType && newDatas[i][j + 1].type == keyType) {
                toDate = newDatas[i][j].yyyymmdd;
                toTime = time;
                this.insertData(machine_id, newDatas[i][j].shift, newDatas[i][j].work_date, frDate, frTime, toDate, toTime, newDatas[i][j].type, "Y");
                frDate = newDatas[i][j + 1].yyyymmdd;
                frTime = "20:01";
              }
            } else if (j == newDatas[i].length - 1) {
              if (newDatas[i][j].type == keyType) {
                toDate = newDatas[i][j].yyyymmdd;
                toTime = time;
                this.insertData(machine_id, newDatas[i][j].shift, newDatas[i][j].work_date, frDate, frTime, toDate, toTime, newDatas[i][j].type, time == "08:00" && j == newDatas[i].length - 1 ? "Y" : "N"); // || j == newDatas[i].length
              }
            }
          }
        }
        this.date = moment(this.date).add(1, "days").format("YYYYMMDD");
      }
    },

    async insertData(machineID, shift, work_date, frDate, frTime, toDate, toTime, typeStatus, endLineYN) {
      // console.log(machineID, frDate, frTime, toDate, toTime);
      var noneWorkingTime = this.noneWorkingTime(frDate, frTime, toDate, toTime);
      await this._dsoCall(
        {
          type: "process",
          updpro: "MES_INS_MECA270",
          para: [machineID, shift, work_date, frDate, frTime, toDate, toTime, noneWorkingTime, endLineYN, typeStatus],
        },
        "update",
        false
      );
    },

    noneWorkingTime(frDate, frTime, toDate, toTime) {
      var dateFR = new Date(frDate.substring(0, 4), frDate.substring(4, 6) - 1, frDate.substring(6, 8), frTime.substring(0, 2), frTime.substring(3, 5));
      var dateTO = new Date(toDate.substring(0, 4), toDate.substring(4, 6) - 1, toDate.substring(6, 8), toTime.substring(0, 2), toTime.substring(3, 5));
      var minutes = Math.floor(Math.abs(dateTO - dateFR) / 60000);
      return minutes;
    },

    setData(data, data2) {
      let datas = this.calculateArray(data);
      let datas2 = this.calculateArray(data2);

      // console.log(datas);
      // console.log(datas2);

      let newDatas = JSON.parse(JSON.stringify(datas));
      let newDatas2 = JSON.parse(JSON.stringify(datas2));

      newDatas.forEach((e, i) => {
        newDatas[i].forEach((_e, j) => {
          newDatas[i][j] = this.minCalculation(newDatas[i][j]);
        });
      });
      newDatas2.forEach((e, i) => {
        newDatas2[i].forEach((_e, j) => {
          newDatas2[i][j] = this.minCalculation(newDatas2[i][j]);
        });
      });

      newDatas.forEach((e, i) => {
        // console.log(e[0])
        newDatas[i]["machine_id"] = e[0].length ? e[0][0]["mc"] : "";
        if (e.length < 16) {
          for (let j = e.length; j < 16; j++) {
            newDatas[i].push([
              {
                type: "blank",
                time: 60,
              },
            ]);
          }
        }

        for (let k = 7; k >= 0; k--) {
          try {
            // console.log(newDatas2[i])
            if (newDatas2[i] != undefined) {
              newDatas[i].unshift(
                newDatas2[i][k]
                  ? newDatas2[i][k]
                  : [
                      {
                        type: "unknown",
                        time: 60,
                      },
                    ]
              );
            } else {
              newDatas[i].unshift([
                {
                  type: "blank",
                  time: 60,
                },
              ]);
            }
          } catch (error) {
            console.log(error);
          }
        }
      });

      // console.log(newDatas)

      // for (let i = 0; i < newDatas.length; i++) {
      //   const e = newDatas[i];
      //   let property = this.calculateDataPercent(e);
      //   //e.machine_id = i + 1;
      //   e.OPERATING = property.OPERATING;
      //   e.PLANNED_DOWNTIME = property.PLANNED_DOWNTIME;
      //   e.NON_OPERATING = property.NON_OPERATING;
      //   e.POWER_OFF = property.POWER_OFF;
      //   e.PREHEATING = property.PREHEATING;
      //   e.OPERATING_PER = this._formatNumber(property.OPERATING_PER, 1) + " %";
      //   e.NON_OPERATING_PER = this._formatNumber(property.NON_OPERATING_PER, 1) + " %";

      // }

      return newDatas;
    },

    calculateDataPercent(array) {
      let data = [];
      for (let i = 0; i < array.length; i++) {
        array[i].forEach((e) => {
          let machine_obj = {};
          machine_obj.time = e.time;
          machine_obj.type = e.type;
          machine_obj.hour = e.hour;

          data.push(machine_obj);
        });
      }
      data = _.groupBy(data, "type");
      let result = {
        OPERATING: 0,
        NON_OPERATING: 0,
        PLANNED_DOWNTIME: 0,
        TRY_OUT: 0,
        POWER_OFF: 0,
        PREHEATING: 0,
        OPERATING_PER: 0,
        NON_OPERATING_PER: 0,
        POWER_OFF_PER: 0,
        PREHEATING_PER: 0,
      };
      //console.log(data)
      for (const key in data) {
        if (Object.hasOwnProperty.call(data, key)) {
          switch (key) {
            case "DEVICE_AVAILABLE":
            case "OPERATING":
            case "TRY_OUT":
              data[key].forEach((e) => {
                result.OPERATING += e.time;
              });
              // result.OPERATING_PER=result.OPERATING/1440*100

              break;
            case "NON-OPERATING":
            case "NO-OPERATION":
              data[key].forEach((e) => {
                result.NON_OPERATING += e.time;
              });
              //  result.NON_OPERATING_PER=result.NON_OPERATING/1440*100
              break;
            case "PLANNED_DOWNTIME":
              data[key].forEach((e) => {
                result.PLANNED_DOWNTIME += e.time;
              });
              //  result.NON_OPERATING_PER=result.NON_OPERATING/1440*100
              break;
            case "STOPPED":
            case "POWER_OFF":
              data[key].forEach((e) => {
                result.POWER_OFF += e.time;
              });
              // result.POWER_OFF_PER=result.POWER_OFF/1440*100
              break;
            case "PREHEATING":
              data[key].forEach((e) => {
                result.PREHEATING += e.time;
              });
              // result.PREHEATING_PER=result.PREHEATING/1440*100
              break;
          }
        }
      }
      result.OPERATING_PER = ((result.OPERATING + result.PREHEATING) / (result.OPERATING + result.PREHEATING + result.PLANNED_DOWNTIME + result.NON_OPERATING)) * 100;
      result.NON_OPERATING_PER = ((result.NON_OPERATING + result.PLANNED_DOWNTIME) / (result.OPERATING + result.PREHEATING + result.PLANNED_DOWNTIME + result.NON_OPERATING)) * 100;
      // for (const key in data) {
      //   if (Object.hasOwnProperty.call(data, key)) {
      //     switch (key) {
      //       case "DEVICE_AVAILABLE":
      //       case "OPERATING":
      //          try {

      //         } catch (error) {
      //           console.log(error)
      //         }
      //        break;

      //       case "NON-OPERATING":
      //       case "NO-OPERATION":
      //         case "PLANNED_DOWNTIME":

      //         break;
      //     }
      //   }
      // }

      return result;
      // let total=0
      // data.forEach(e => {
      //   total+=e.time
      // });
      //  console.log(data)
      // console.log(total)
    },

    calculateArray(data) {
      //////////////////////////////////////
      let newData = [];
      for (const key in data) {
        if (Object.hasOwnProperty.call(data, key)) {
          const e = data[key];

          newData.push({
            mc: key,
            data: e,
          });
        }
      }
      let newData2 = [];
      newData.forEach((e) => {
        e.data = _.uniqBy(e.data, "crt_dt");
        for (let i = 0; i < e.data.length; i++) {
          const _e = e.data[i];

          try {
            let date = new Date(_e.crt_dt);
            let min = date.getMinutes();
            let hour = date.getHours();
            e.data[i]["hour"] = parseInt(hour);
            e.data[i]["min"] = parseInt(min) + 1;
            newData2.push({
              machine_id: e.data[i].machine_id,
              type: e.data[i].status,
              hh: e.data[i].hour,
              min: e.data[i].min,
            });
          } catch (error) {
            console.log(error);
          }
        }
      });

      let leftOver = this.reFillData(newData2);

      leftOver.forEach((e) => {
        newData2.push(e);
      });

      newData2 = _.orderBy(newData2, ["machine_id", "hh", "min"], ["asc", "asc", "asc"]);
      for (let i = 0; i < this.plan_down_time.length; i++) {
        const e = this.plan_down_time[i];
        let mc = parseInt(e.LINE_ID);
        let fromHH = 0;
        let toHH = 0;
        let fromMin = 0;
        let toMin = 0;

        let nextDay = moment(this.date).add(1, "days").format("YYYYMMDD");

        fromHH = parseInt(e.FR_TIME.substr(0, 2));
        toHH = parseInt(e.TO_TIME.substr(0, 2));
        fromMin = parseInt(e.FR_TIME.substr(3, 2));
        toMin = parseInt(e.TO_TIME.substr(3, 2));

        if (e.FR_DT < this.date && e.TO_DT > nextDay) {
          fromHH = 0;
          toHH = 24;
        } else if (e.FR_DT == this.date) {
          toHH = 24;
          if (e.TO_DT > nextDay) {
            fromHH = 0;
          }
        }

        let mid = toHH - fromHH;
        for (let i = 0; i < newData2.length; i++) {
          let _e = newData2[i];
          if (_e.machine_id === mc && (_e.type === "NON-OPERATING" || _e.type === "NO-OPERATION" || _e.type === "POWER_OFF" || _e.type === "STOPPED" || _e.type === "unknown")) {
            if (mid > 0) {
              for (let j = fromHH + 1; j < toHH; j++) {
                if (_e.hh == j) {
                  newData2[i]["type"] = "PLANNED_DOWNTIME";
                }
              }
            }

            if (_e.hh == fromHH && _e.min >= fromMin) {
              newData2[i]["type"] = "PLANNED_DOWNTIME";
            }
            if (_e.hh == toHH && _e.min <= toMin) {
              newData2[i]["type"] = "PLANNED_DOWNTIME";
            }
          }
        }
      }

      for (const key in this.try_out_x[0]) {
        if (Object.hasOwnProperty.call(this.try_out_x[0], key)) {
          const e = this.try_out_x[0][key];
          if (e > 0) {
            for (let i = 0; i < newData2.length; i++) {
              if (newData2[i]["machine_id"] == key && (newData2[i]["type"] == newData2[i] || newData2[i]["type"] == "DEVICE_AVAILABLE") && newData2[i]["hh"] >= 8 && newData2[i]["hh"] < 20) {
                newData2[i]["type"] = "TRY_OUT";
              }
            }
          }
        }
      }
      for (const key in this.try_out_y[0]) {
        if (Object.hasOwnProperty.call(this.try_out_y[0], key)) {
          const e = this.try_out_y[0][key];
          if (e > 0) {
            for (let i = 0; i < newData2.length; i++) {
              if (newData2[i]["machine_id"] == key && (newData2[i]["type"] == "OPERATING" || newData2[i]["type"] == "DEVICE_AVAILABLE") && (newData2[i]["hh"] >= 20 || newData2[i]["hh"] < 8)) {
                newData2[i]["type"] = "TRY_OUT";
              }
            }
          }
        }
      }
      let datas = this.reArrOrderFunction(newData2, "machine_id");
      for (let i = 0; i < datas.length; i++) {
        datas[i] = this.reArrOrderFunction(datas[i], "hh");
      }

      return datas;
    },

    reFillData(array) {
      let result = [];
      for (let i = array.length - 1; i > 0; i--) {
        const e = array[i];
        const _e = array[i - 1];

        if (e.hh - _e.hh > 1) {
          if (e.machine_id == _e.machine_id) {
            for (let j = 1; j <= 60; j++) {
              for (let k = _e.hh + 1; k < e.hh; k++) {
                result.push({
                  hh: k,
                  machine_id: e.machine_id,
                  min: j,
                  type: "unknown",
                });
              }
            }
          }
        }
        if (e.hh - _e.hh > -15 && e.hh - _e.hh < 0) {
          for (let j = 1; j <= 60; j++) {
            for (let k = 8; k < e.hh; k++) {
              result.push({
                hh: k,
                machine_id: e.machine_id,
                min: j,
                type: "unknown",
              });
            }
          }
        }
      }
      for (let i = array.length - 1; i > 0; i--) {
        const e = array[i];
        const _e = array[i - 1];
        if (e.min - _e.min > 1) {
          if (e.hh == _e.hh) {
            for (let k = _e.min + 1; k < e.min; k++) {
              result.push({
                hh: e.hh,
                machine_id: e.machine_id,
                min: k,
                type: e.type == _e.type ? e.type : _e.type,
              });
            }
          } else {
            for (let k = 1; k < e.min; k++) {
              result.push({
                hh: e.hh,
                machine_id: e.machine_id,
                min: k,
                type: e.type == _e.type ? e.type : _e.type,
              });
            }

            for (let k = _e.min + 1; k <= 60; k++) {
              result.push({
                hh: _e.hh,
                machine_id: _e.machine_id,
                min: k,
                type: e.type == _e.type ? e.type : _e.type,
              });
            }
          }
        } else if (e.min - _e.min < 0) {
          if (e.min - _e.min > -60) {
            if (_e.min == 60) {
              for (let k = 1; k < e.min; k++) {
                result.push({
                  hh: e.hh,
                  machine_id: e.machine_id,
                  min: k,
                  type: e.type == _e.type ? e.type : _e.type,
                });
              }
            } else {
              for (let k = _e.min + 1; k <= 60; k++) {
                result.push({
                  hh: _e.hh,
                  machine_id: _e.machine_id,
                  min: k,
                  type: e.type == _e.type ? e.type : _e.type,
                });
              }
              if (e.min > 1) {
                for (let k = 1; k < e.min; k++) {
                  result.push({
                    hh: e.hh,
                    machine_id: e.machine_id,
                    min: k,
                    type: e.type == _e.type ? e.type : _e.type,
                  });
                }
              }
            }
          }
        } else if (e.min - _e.min == 0) {
          for (let k = 1; k < e.min; k++) {
            result.push({
              hh: e.hh,
              machine_id: e.machine_id,
              min: k,
              type: e.type == _e.type ? e.type : _e.type,
            });
          }

          for (let k = _e.min + 1; k <= 60; k++) {
            result.push({
              hh: _e.hh,
              machine_id: _e.machine_id,
              min: k,
              type: e.type == _e.type ? e.type : _e.type,
            });
          }
        }
      }
      return result;
    },

    reArrOrderFunction(array, sortCond) {
      let result = [];
      array = _.groupBy(array, sortCond);
      for (const key in array) {
        if (Object.hasOwnProperty.call(array, key)) {
          const e = array[key];

          result.push(e);
        }
      }
      return result;
    },

    minCalculation(array) {
      let result = [];
      let temp = [];
      let mc = array[0].machine_id;
      let start = 0;
      let end = 0;
      for (let i = 0; i < array.length - 1; i++) {
        const e = array[i];
        const _e = array[i + 1];

        if (_e.type != e.type) {
          if (temp.length == 0) {
            temp.push({
              start: 0,
              end: i,
            });
          } else {
            temp.push({
              start: start,
              end: i,
            });
          }
          start = i + 1;
          end = i + 1;
        } else {
          if (i == array.length - 2) {
            temp.push({
              start: end,
              end: array.length - 1,
            });
          }
        }
      }
      temp.forEach((e, i) => {
        result.push({
          mc: mc,
          hour: array[0].hh,
          type: array[e.start].type,
          time: array[e.end].min - array[e.start].min == 0 ? 1 : temp.length === 1 ? 60 : array[e.end].min - array[e.start].min + 1, // array[e.end].min - array[e.start].min == 0 ? 1 : array[e.end].min - array[e.start].min + 1,
          start: e.start,
          end: e.end,
        });
      });
      return result;
    },

    async initDataList() {
      this.noneWorkTypeListOriginal = await this._callProcedure("LG_LST_MECA270_NWT");
      this.noneWorkTypeGroupList = await this._callProcedure("LG_LST_MECA270_NWT_GRP");
      this.castingLineList = await this._callProcedure("LG_LST_MECA270_CL");
      this.shiftList = [
        {
          CODE: "X",
          NAME: this.$t("day_shift"),
        },
        {
          CODE: "Y",
          NAME: this.$t("night_shift"),
        },
      ];
    },

    cellClassName(row, columnfield, value, rowdata) {
      switch (columnfield) {
        case "NONE_WORK_TIME":
          return "cellCorrect";
          break;
        case "CAV_CAV1":
        case "CAV_CAV2":
        case "CAV_CAV3":
        case "CAV_CAV4":
          if (rowdata.NONE_WORK_TIME != rowdata.CAV_CAV1 + rowdata.CAV_CAV2 + rowdata.CAV_CAV3 + rowdata.CAV_CAV4) {
            return "cellIncorrect";
          } else {
            return "cellCorrect";
          }
          break;
        case "POS_GATE":
        case "POS_FLOW":
        case "POS_BOSS":
        case "POS_BALL":
        case "POS_BODY":
        case "POS_OTHER":
          if (rowdata.NONE_WORK_TIME != rowdata.POS_GATE + rowdata.POS_FLOW + rowdata.POS_BOSS + rowdata.POS_BALL + rowdata.POS_BODY + rowdata.POS_OTHER) {
            return "cellIncorrect";
          } else {
            return "cellCorrect";
          }
          break;
      }
    },

    initHeader() {
      this.headerGrdD = [
        {
          dataField: "SEQ",
          caption: this.$t("no"),
          allowEditing: false,
        },
        {
          dataField: "LINE_NAME",
          caption: this.$t("casting_line"),
          allowEditing: false,
        },
        {
          dataField: "WORK_DATE",
          caption: this.$t("date"),
          allowEditing: false,
          dataType: "date",
        },
        {
          dataField: "WORK_SHIFT",
          caption: this.$t("shift"),
          allowEditing: false,
          alignment: "center",
          lookup: {
            dataSource: this.shiftList,
            valueExpr: "CODE",
            displayExpr: "NAME",
          },
        },
        {
          dataField: "CUSTOMER",
          caption: this.$t("customer"),
          allowEditing: false,
        },
        {
          dataField: "ITEM_CODE",
          caption: this.$t("item_code"),
          allowEditing: false,
        },
        {
          dataField: "ITEM_NAME",
          caption: this.$t("item_name"),
          allowEditing: false,
        },
        {
          dataField: "MOLD_CODE",
          caption: this.$t("ci_mold"),
          allowEditing: false,
        },
        {
          caption: this.$t("none_work_time"),
          alignment: "center",
          columns: [
            {
              dataField: "FR_DT_TIME",
              caption: this.$t("start_time"),
              allowEditing: false,
            },
            {
              dataField: "TO_DT_TIME",
              caption: this.$t("end_time"),
              allowEditing: false,
            },
            {
              dataField: "NONE_WORK_TIME",
              caption: this.$t("none_time_minutes"),
              allowEditing: false,
              dataType: "number",
              formatFloat: 0,
              cellclassname: this.cellClassName,
            },
          ],
        },
        {
          caption: this.$t("basic"),
          alignment: "center",
          columns: [
            {
              dataField: "CI_MOLD",
              caption: this.$t("ci_mold"),
              allowEditing: false,
            },
            {
              dataField: "PIC",
              caption: this.$t("pic"),
              allowEditing: false,
            },
          ],
        },
        {
          caption: this.$t("none_work_information"),
          alignment: "center",
          columns: [
            {
              dataField: "STATUS",
              caption: this.$t("status"),
              allowEditing: false,
            },
            {
              dataField: "NWT_GRP_PK",
              caption: this.$t("none_working_group"),
              allowEditing: false,
              lookup: {
                dataSource: this.noneWorkTypeGroupList,
                displayExpr: "GRP_NAME",
                valueExpr: "PK",
              },
            },
            {
              dataField: "NWT_PK",
              caption: this.$t("none_work_reason"),
              allowEditing: false,
              lookup: {
                dataSource: this.noneWorkTypeListOriginal,
                displayExpr: "TYPE_NAME",
                valueExpr: "PK",
              },
            },
          ],
        },
        {
          caption: this.$t("cavity"),
          alignment: "center",
          columns: [
            {
              dataField: "CAV_CAV1",
              caption: this.$t("cav1"),
              allowEditing: true,
              dataType: "number",
              formatFloat: 0,
              cellclassname: this.cellClassName,
            },
            {
              dataField: "CAV_CAV2",
              caption: this.$t("cav2"),
              allowEditing: true,
              dataType: "number",
              formatFloat: 0,
              cellclassname: this.cellClassName,
            },
            {
              dataField: "CAV_CAV3",
              caption: this.$t("cav3"),
              allowEditing: true,
              dataType: "number",
              formatFloat: 0,
              cellclassname: this.cellClassName,
            },
            {
              dataField: "CAV_CAV4",
              caption: this.$t("cav4"),
              allowEditing: true,
              dataType: "number",
              formatFloat: 0,
              cellclassname: this.cellClassName,
            },
          ],
        },
        {
          caption: this.$t("position"),
          alignment: "center",
          columns: [
            {
              dataField: "POS_GATE",
              caption: this.$t("gate"),
              allowEditing: true,
              dataType: "number",
              formatFloat: 0,
              cellclassname: this.cellClassName,
            },
            {
              dataField: "POS_FLOW",
              caption: this.$t("o_flow"),
              allowEditing: true,
              dataType: "number",
              formatFloat: 0,
              cellclassname: this.cellClassName,
            },
            {
              dataField: "POS_BOSS",
              caption: this.$t("boss"),
              allowEditing: true,
              dataType: "number",
              formatFloat: 0,
              cellclassname: this.cellClassName,
            },
            {
              dataField: "POS_BALL",
              caption: this.$t("ball"),
              allowEditing: true,
              dataType: "number",
              formatFloat: 0,
              cellclassname: this.cellClassName,
            },
            {
              dataField: "POS_BODY",
              caption: this.$t("body"),
              allowEditing: true,
              dataType: "number",
              formatFloat: 0,
              cellclassname: this.cellClassName,
            },
            {
              dataField: "POS_OTHER",
              caption: this.$t("other"),
              allowEditing: true,
              dataType: "number",
              formatFloat: 0,
              cellclassname: this.cellClassName,
            },
          ],
        },
        {
          dataField: "DESCRIPTION",
          caption: this.$t("description"),
          allowEditing: true,
        },
        {
          dataField: "MOD_BY",
          caption: this.$t("last_modify_by"),
          allowEditing: false,
        },
      ];
    },
  },
};
</script>
<style>
.cellIncorrect {
  background-color: #fefe98 !important;
}
.cellCorrect {
  background-color: #c5f5fe !important;
}
</style>
