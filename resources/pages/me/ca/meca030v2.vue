<template>
  <v-container fluid v-resize="onResize">
    <v-row dense>
      <v-col cols="12">
        <v-card>
          <v-progress-linear :value="100 * progressValue / maxValue" :color="currentTheme"></v-progress-linear>
          <div  class="px-2 py-1">
            <v-row dense>
              <v-col cols="2">
                <DxDateBox dense type="date" v-model="date_watch" :label="$t('date_from')" :placeholder="$t('date_from')" :hint="$t('date_from')" @valueChanged="changedFromDate" class="pr-2" />
              </v-col>
              <v-col cols="1" class="d-flex">
                <BaseButton icon_type="search" :btn_text="$t('search')" @onclick="onSearch" />
                <v-spacer></v-spacer>
                <BaseButton btn_type="icon" :icon_type="!isMaximized ? 'maximize' : 'minimize'" @onclick="maximizeScreen" />
              </v-col>
              <v-col cols="9" class="d-flex justify-end">
                <v-spacer></v-spacer>
                <DigitalClock size="1"/>
              </v-col>
              <v-col cols="2">
                <v-btn block dark depressed color="grey" x-small>
                  <span class="font-weight-bold mr-1">{{$t("power_off")}}</span>
                  <v-spacer></v-spacer>
                  <span class="font-weight-bold">{{Intl.NumberFormat().format(sumPowerOff)}}</span>
                </v-btn>
              </v-col>
              <v-col cols="2">
                <v-btn block dark depressed color="error" x-small>
                  <span class="font-weight-bold mr-1">{{$t("non_operating")}}</span>
                  <v-spacer></v-spacer>
                  <span class="font-weight-bold">{{Intl.NumberFormat().format(sumNonOperating)}}</span>
                </v-btn>
              </v-col>
              <v-col cols="2">
                <v-btn block dark depressed color="info" x-small>
                  <span class="font-weight-bold mr-1">{{$t("operating")}}</span>
                  <v-spacer></v-spacer>
                  <span class="font-weight-bold">{{Intl.NumberFormat().format(sumOperating)}}</span>
                </v-btn>
              </v-col>
              <v-col cols="2">
                <v-btn block dark depressed color="warning" x-small>
                  <span class="font-weight-bold mr-1">{{$t("preheating")}}</span>
                  <v-spacer></v-spacer>
                  <span class="font-weight-bold">{{Intl.NumberFormat().format(sumPreheating)}}</span>
                </v-btn>
              </v-col>
              <v-col cols="2">
                <v-btn block dark depressed color="success" x-small>
                  <span class="font-weight-bold mr-1">{{$t("planned_downtime")}}</span>
                  <v-spacer></v-spacer>
                  <span class="font-weight-bold">{{Intl.NumberFormat().format(sumPlannedDowntime)}}</span>
                </v-btn>
              </v-col>
              <v-col cols="2">
                <v-btn block dark depressed color="purple" x-small>
                  <span class="font-weight-bold mr-1">{{$t("try_out")}}</span>
                  <v-spacer></v-spacer>
                  <span class="font-weight-bold">{{Intl.NumberFormat().format(sumTryOut)}}</span>
                </v-btn>
              </v-col>
              <v-col cols="12" :style="isShowMenu ? 'filter: contrast(80%);' : ''">
                <BaseGridView
                  ref="grdFactors"
                  :headertype="1"
                  :header="dynamicHeader"
                  sel_procedure=""
                  :multiselect="true"
                  :hideHeader="true"
                  :filter_paras="[]"
                  @cellClick="cellClick"
                  :enableTooltip="false" 
                />
              </v-col>
            </v-row>
          </div>
        </v-card>
      </v-col>
    </v-row>
    <jqxmenu ref="myMenuSetting2" @shown="shownMenu" @closed="closedMenu" :width="410" :mode="'popup'" :autoOpenPopup="false" z-index="900">
      <template>
        <v-simple-table dense>
          <template v-slot:default>
            <thead>
              <tr>
                <th style="text-align: left">Machine ID</th>
                <th style="text-align: left">{{ tooltipData.line }}</th>
              </tr>
            </thead>
            <tbody>
              <tr v-for="(item, idx) in tooltipData.cellValue" :key="idx"
              style="text-align: left; color: white;" :class="item.bgColor">
                <td>{{ $t(item.type) }}</td>
                <td>{{ item.time }} ({{ item.minutes }})</td>
                <td></td>
              </tr>
            </tbody>
          </template>
        </v-simple-table>
      </template>
    </jqxmenu>
  </v-container>
</template>

<!-- ================================================================= END DESIGN LAYOUT & BEGIN SCRIPT ========================================================================= -->

<script>
import moment from "moment";
export default {
  /*############### DEFAULT #######################*/
  layout: "default",
  middleware: "user",
  /*############### components ####################*/
  components: {
    DigitalClock: () => import("@/components/part/me/ca/DigitalClock"),
  },
  /*############### data ##########################*/
  data: () => ({
    //////testing///////////
    date_from: "",
    date_to: "",

    ///////////////
    dynamicHeader: [],
    dt_from: "",
    date_watch: new Date(),
    date: "",
    interval: null,
    machine_list: null,
    try_out_x: null,
    try_out_y: null,
    try_out: null,
    plan_down_time: null,
    date_current: "",
    date_check: "",
    date_chose: "",
    isMaximized: false,
    hour_current: "",
    min_current: "",
    date_after: "",
    /////////////
    isShowMenu: false,
    tooltipData: {
      line: "",
      time: "",
      cellValue: [],
    },
    maxValue: 1,
    progressValue: 0,
    
    sumPowerOff: 0,
    sumNonOperating: 0,
    sumOperating: 0,
    sumPreheating: 0,
    sumPlannedDowntime: 0,
    sumTryOut: 0,
  }),
  /*############### created #######################*/
  async created() {
    await this.changedFromDate(new Date());
    this.onSearch();
  },
  beforeDestroy() {
    clearInterval(this.interval);
  },
  /*############### watch ######################*/
  watch: {},
  /*############### computed ######################*/
  computed: {
    user() {
      return this.$store.getters["auth/user"];
    },
    gridHeight() {
      return this._calculateHeight(this.formContainerHeight, 84);
    },
    /* masterContainerHeight() {
      return this._calculateHeight(this.formContainerHeight,70);
    }, */
    grdHeader() {
      return [
        {
          field: "factors",
          width: 100,
          title: "factors",
          alignment: "center",
          type: "number",
        },
      ];
    },
    activeForm2() {
      return this.$store.getters["auth/activeForm2"];
    },
  },
  /*############### mounted #######################*/
  mounted() {
    // this.autoRefresh();
  },

  /*############### methods #######################*/
  methods: {
    // autoRefresh() {
    //   this.interval = setInterval(() => {
    //     this.$refs.myMenuSetting2.close();
    //     this.onSearch();
    //   }, 1000 * 60);
    // },
    maximizeScreen() {
      this.isMaximized = !this.isMaximized;
      if (this.isMaximized) {
        this.$nuxt.$emit("changeLayout", "monitoring");
      } else {
        this.$nuxt.$emit("changeLayout", "default");
      }
    },
    /////////////////test///////////
    getCurrentTime(time) {
      let day = new Date(time).setHours(0, 0, 0, 0);
      this.date_current = new Date(day);
      this.hour_current = new Date(time).getHours();
      this.min_current = new Date(time).getMinutes();
    },
    getCurrentTime2() {
      this.date_current = new Date();
      this.hour_current = new Date().getHours();
      this.min_current = new Date().getMinutes();
    },
    changedFromDate(obj) {
      this.dt_from = moment(obj.value).format("YYYYMMDD");
      this.date = moment(obj.value).format("YYYY-MM-DDT");
      if (obj.value == undefined) {
        let day = new Date(obj).setHours(0, 0, 0, 0);
        this.date_chose = new Date(day);

        this.date_after = moment(new Date(obj)).format("YYYY-MM-DDT");
      } else {
        var day = new Date(obj.value).setHours(0, 0, 0, 0);
        this.date_chose = new Date(day);

        this.date_after = moment(new Date(obj.value)).format("YYYY-MM-DDT");
      }
    },
    getPreviousDay(date = new Date()) {
      const previous = new Date(date.getTime());
      previous.setDate(date.getDate() - 1);

      return previous;
    },
    async onSearch() {
      clearInterval(this.interval);
      if (this.dt_from >= "20221109") {
        if (this.dt_from == moment(new Date()).format("YYYYMMDD")) {
          this.$refs.myMenuSetting2.close();
          this.onSearch2();
          this.interval = setInterval(() => {
            this.$refs.myMenuSetting2.close();
            this.onSearch2();
          }, 1000 * 60);
        } else {
          this.$refs.myMenuSetting2.close();
          this.onSearch2();
        }
      } else {
        this.onSearch1();
      }
      this.progressValue = 0;
    },
    async onSearch1() {
      if (this.activeForm2 !== this.activeForm) return;
      this.dynamicHeader = [];
      let curTime = await this._callProcedure("mes_sel_sys_time", [""], "Y");
      // console.log(curTime)
      this.getCurrentTime(curTime[0].YYYYMMDDHHmm);
      // this.getCurrentTime2();
      //console.log(this.date_current)
      let data = await this._callProcedure("mes_sel_meca030", [this.dt_from], "Y");
      let headerData = data; //this array is for dynamic header only
      let dataChartArr = []; //data from store proce
      let dataMachineChartArr = []; //data group by machine id
      let factorArray = []; //data group by factors
      let firstStepData = []; //data of the array after first change
      let empty_Space = []; //array for empty spaces
      let empty_Hh_Row = []; //array for empty hh-flter the empty hh from machines
      let empty_Hh_Row2 = []; //array for empty hh-create hh if doesnt exist

      //insert the none_operating time at 8 A:M,this part check the data from procedure and delete the redundant rows.
      for (let index = data.length - 1; index >= 0; index--) {
        const item = data[index];
        if (this.date_current < this.date_chose) {
          item.type = "blank";
        } else {
          if (this.hour_current == 8 && this.date_current <= this.date_chose) {
            let check_var = false;
            data.forEach((x) => {
              if (x.type === "operating" && x.machine_id == item.machine_id) {
                check_var = true;
              }
            });
            if (item.type == "none_operating" && check_var == false) {
              item.min_mi = 8 * 60;
              item.max_mi = 8 * 60 + this.min_current;
            }
            if (item.type == "none_operating" && check_var == true) {
              data.splice(index, 1);
            }
          }
        }
      }
      //END-insert the none_operating time at 8 A:M,this part check the data from procedure and delete the redundant rows.
      // console.log(this.date_current+"d"+this.date_chose+"dsa"+this.hour_current )
      if (this.date_current < this.date_chose || (this.date_current <= this.date_chose && this.hour_current < 8)) {
        // console.log(this.date_current+"d"+this.date_chose )
        //this part resort the data, and group it by property "machine_id"
        let data2 = [];

        Object.values(_.groupBy(data, "machine_id")).forEach((val) => data2.push(val));
        //END-this part resort the data, and group it by property "machine_id"

        //this part create an array of property "hh" to find what "hh"  machine_id is lack of, and fill them up with blank or none_operating depend on the current time
        data.forEach((e) => {
          e.type = "blank";
        });
        data2.forEach((e) => {
          let hh_Array = Array.from(new Set(Array.from(e, (x) => x["hh"])));
          //  e.type="blank"
          empty_Hh_Row.push({
            a: e[0].machine_id,
            b: hh_Array,
          });
        });
        let arr1 = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23];
        empty_Hh_Row.forEach((e) => {
          let hh = e.b;
          let difference = arr1.filter((x) => !hh.includes(x));
          if (difference.length > 0) {
            difference.forEach((x) => {
              empty_Hh_Row2.push({
                machine_id: e.a,
                hh: x,
                min_mi: x * 60,
                max_mi: x * 60 + 60,
                type: "blank",
              });
            });
          }
        });
        //resort data
        data = [...data, ...empty_Hh_Row2];
        data = _.sortBy(data, "hh");
        data = _.sortBy(data, "machine_id");
        //END-resort data
      } else {
        //this part resort the data, and group it by property "machine_id"
        let data2 = [];
        Object.values(_.groupBy(data, "machine_id")).forEach((val) => data2.push(val));
        //END-this part resort the data, and group it by property "machine_id"

        //this part create an array of property "hh" to find what "hh"  machine_id is lack of, and fill them up with blank or none_operating depend on the current time
        data2.forEach((e) => {
          let hh_Array = Array.from(new Set(Array.from(e, (x) => x["hh"])));
          empty_Hh_Row.push({
            a: e[0].machine_id,
            b: hh_Array,
          });
        });
        let arr1 = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23];
        empty_Hh_Row.forEach((e) => {
          let hh = e.b;
          let difference = arr1.filter((x) => !hh.includes(x));
          if (difference.length > 0) {
            difference.forEach((x) => {
              if (x >= 0 && x <= 7) {
                if (this.date_current <= this.date_chose) {
                  // console.log(this.date_chose)
                  //console.log(this.date_current)
                  empty_Hh_Row2.push({
                    machine_id: e.a,
                    hh: x,
                    min_mi: x * 60,
                    max_mi: x * 60 + 60,
                    type: "blank",
                  });
                } else {
                  empty_Hh_Row2.push({
                    machine_id: e.a,
                    hh: x,
                    min_mi: x * 60,
                    max_mi: x * 60 + 60,
                    type: "none_operating",
                  });
                }
              } else {
                if (this.hour_current <= x && this.date_current <= this.date_chose) {
                  //  console.log(e.a);
                  //  console.log(x);

                  //  console.log(this.date_current);
                  //  console.log(this.date_chose);
                  if (this.hour_current == x) {
                    // console.log(this.min_current);
                    empty_Hh_Row2.push(
                      {
                        machine_id: e.a,
                        hh: x,
                        min_mi: x * 60,
                        max_mi: x * 60 + this.min_current,
                        type: "none_operating",
                      },
                      {
                        machine_id: e.a,
                        hh: x,
                        min_mi: x * 60 + this.min_current,
                        max_mi: x * 60 + 60,
                        type: "blank",
                      }
                    );
                  } else {
                    empty_Hh_Row2.push({
                      machine_id: e.a,
                      hh: x,
                      min_mi: x * 60,
                      max_mi: x * 60 + 60,
                      type: "blank",
                    });
                  }
                } else {
                  empty_Hh_Row2.push({
                    machine_id: e.a,
                    hh: x,
                    min_mi: x * 60,
                    max_mi: x * 60 + 60,
                    type: "none_operating",
                  });
                }
              }
            });
          }
        });
        //END-this part create an array of property "hh" to find what "hh"  machine_id is lack of, and fill them up with blank or none_operating depend on the current time

        //resort data
        data = [...data, ...empty_Hh_Row2];
        data = _.sortBy(data, "hh");
        data = _.sortBy(data, "machine_id");
        //console.log(data)
        //END-resort data

        //this part find those that none_operating but not appear in data, add them, depends on current hour and minute to specify whether its blank or none_operating
        for (let i = data.length - 1; i > 0; i--) {
          const data_e = data[i];
          const data_e_after = data[i - 1];

          if (data_e.min_mi - data_e_after.max_mi > 2) {
            if (Math.floor(data_e_after.max_mi / 60) == data_e_after.hh) {
              if (this.hour_current <= data_e_after.hh && this.date_current <= this.date_chose) {
                if ((this.hour_current = data_e_after.hh)) {
                  empty_Space.push(
                    {
                      machine_id: data_e.machine_id,
                      hh: data_e_after.hh,
                      min_mi: data_e_after.max_mi,
                      max_mi: data_e_after.hh * 60 + this.min_current,
                      type: data_e_after.hh * 60 + this.min_current - data_e_after.max_mi > 10 ? "none_operating" : "operating", /////////////note
                    },
                    {
                      machine_id: data_e.machine_id,
                      hh: data_e_after.hh,
                      min_mi: data_e_after.hh * 60 + this.min_current,
                      max_mi: data_e_after.hh * 60 + 60,
                      type: "blank",
                    },
                    {
                      machine_id: data_e.machine_id,
                      hh: data_e.hh,
                      min_mi: data_e_after.hh * 60 + 60,
                      max_mi: data_e.min_mi,
                      type: "blank",
                    }
                  );
                } else {
                  empty_Space.push(
                    {
                      machine_id: data_e.machine_id,
                      hh: data_e_after.hh,
                      min_mi: data_e_after.max_mi,
                      max_mi: data_e_after.hh * 60 + 60,
                      type: "blank",
                    },
                    {
                      machine_id: data_e.machine_id,
                      hh: data_e.hh,
                      min_mi: data_e_after.hh * 60 + 60,
                      max_mi: data_e.min_mi,
                      type: "blank",
                    }
                  );
                }
              }
              // else if(this.getPreviousDay()<this.date_current){
              //   if(this.hour_current<=data_e.hh){
              //       empty_Space.push(
              //      {
              //       machine_id: data_e.machine_id,
              //       hh: data_e.hh,
              //       min_mi: data_e_after.hh * 60 + 60,
              //       max_mi: data_e.min_mi,
              //       type: "blank",
              //     })
              //   }else{
              //          empty_Space.push(
              //     {
              //       machine_id: data_e.machine_id,
              //       hh: data_e_after.hh,
              //       min_mi: data_e_after.max_mi,
              //       max_mi: data_e_after.hh * 60 + 60,
              //       type: "none_operating",
              //     },
              //     {
              //       machine_id: data_e.machine_id,
              //       hh: data_e.hh,
              //       min_mi: data_e_after.hh * 60 + 60,
              //       max_mi: data_e.min_mi,
              //       type: "none_operating",
              //     }
              //   );
              //   }

              // }
              else {
                //console.log(this.getPreviousDay());
                //   console.log("cr",this.hour_current);
                //   console.log("hh",data_e_after.hh);
                empty_Space.push(
                  {
                    machine_id: data_e.machine_id,
                    hh: data_e_after.hh,
                    min_mi: data_e_after.max_mi,
                    max_mi: data_e_after.hh * 60 + 60,
                    type: "none_operating",
                  },
                  {
                    machine_id: data_e.machine_id,
                    hh: data_e.hh,
                    min_mi: data_e_after.hh * 60 + 60,
                    max_mi: data_e.min_mi,
                    type: "none_operating",
                  }
                );
              }
            } else {
              if (this.hour_current < data_e.hh && this.date_current <= this.date_chose) {
                empty_Space.push({
                  machine_id: data_e.machine_id,
                  hh: data_e.hh,
                  min_mi: data_e_after.max_mi,
                  max_mi: data_e_after.max_mi + (data_e.min_mi - data_e_after.max_mi),
                  type: "blank",
                });
              } else {
                empty_Space.push({
                  machine_id: data_e.machine_id,
                  hh: data_e.hh,
                  min_mi: data_e_after.max_mi,
                  max_mi: data_e_after.max_mi + (data_e.min_mi - data_e_after.max_mi),
                  type: "none_operating",
                });
              }
            }
          } else if (Math.sign(data_e.min_mi - data_e_after.max_mi) === -1) {
            //console.log(data_e.machine_id+"+"+data_e.min_mi+"+"+data_e_after.max_mi)
            if (data_e.min_mi > 1 && data_e.min_mi < 60) {
              //  console.log("o"+data_e.machine_id+"+"+data_e.min_mi+"+"+data_e_after.max_mi)
              empty_Space.push({
                machine_id: data_e.machine_id,
                hh: data_e.hh,
                min_mi: 0,
                max_mi: data_e.min_mi,
                type: "none_operating",
              });
            }
          }
        }
        //END-this part find those that none_operating but not appear in data, add them, depends on current hour and minute to specify whether its blank or none_operating
      }
      //resort data
      data = [...data, ...empty_Space];
      data = _.sortBy(_.sortBy(_.sortBy(data, "machine_id"), "hh"), "min_mi");
      //console.log(data);
      //END-resort data

      /////***********GRID'S ARRAY*************/////

      //this is to create an array contains machine_id
      Object.values(_.groupBy(data, "machine_id")).forEach((val) => dataMachineChartArr.push(val));
      //END-this is to create an array contains machine_id depends on the data

      //this is to create an array contains factors, ex:operating, none_operating..v.v depend on the data
      for (var key in _.groupBy(data, "type")) {
        if (_.groupBy(data, "type").hasOwnProperty(key)) {
          factorArray.push(key);
        }
      }
      //END-this is to create an array contains factors, ex:operating, none_operating..v.v depend on the data

      //this forloop to loop through the array from store proce and modify it to the right format-for the grid
      let minutesTotal = 1440;
      if (this.date_current <= this.date_chose) {
        minutesTotal = (this.hour_current - 8) * 60 + this.min_current;
      }
      if (minutesTotal <= 0) {
        minutesTotal = 1440;
      }
      // console.log(minutesTotal)

      for (let i = 0; i < factorArray.length; i++) {
        const e = factorArray[i];

        for (let j = 0; j < dataMachineChartArr.length; j++) {
          let one = 0;
          let _machineData = [];
          const eJ = dataMachineChartArr[j];

          for (let k = 0; k < eJ.length; k++) {
            const eK = eJ[k];

            if (e == eK.type) {
              one += eK.max_mi - eK.min_mi;
            }
            _machineData.push({
              type: eK.type,
              time: eK.max_mi - eK.min_mi,
              hour: eK.hh,
            });
          }
          //console.log(one);
          if (one <= 0) {
            one = 0;
          } else {
            if (this.date_current <= this.date_chose) {
              if (one >= (this.hour_current - 8) * 60 + this.min_current) {
                one = (this.hour_current - 8) * 60 + this.min_current;
              }
            }
          }

          firstStepData.push({
            a: (Math.round((one / minutesTotal) * 100 * 100) / 100).toFixed(2),
            b: one,
            c: eJ[0].machine_id,
            d: e,
            e: _machineData,
          });
        }
      }
      //END-this forloop to loop through the array from store proce and modify it to the right format-for the grid

      //this fucntion to get the machine_id's array only
      let machines = Array.from(new Set(Array.from(firstStepData, (x) => x["c"])));
      //END-this fucntion to get the machine_id's array only

      //this one to form the final form of the array=> to the grid
      let datas = [];
      machines.forEach((q) => {
        let _data = firstStepData.filter((w) => w["c"] == q);
        // console.log(_data)
        let _machine = _data[0].c;
        let _machineData = _data[0].e;
        let _operated = 0;
        let _none_operated = 0;
        //  console.log(_data.find((b) => b["d"] == "operating"))
        if (_data.find((b) => b["d"] == "operating") != undefined) {
          _operated = _data.find((b) => b["d"] == "operating").b;
        }

        //
        if (_data.find((b) => b["d"] == "none_operating") != undefined) {
          _none_operated = _data.find((b) => b["d"] == "none_operating").b;
        }

        let _obj = {
          machine_id: _machine,
          // machine_data:_machineData,
          operated: Math.sign(_operated) == -1 ? 0 : _operated,
          none_operated: Math.sign(_none_operated) == -1 ? 0 : _none_operated,
        };
        _machineData.forEach((x) => {
          if (_obj.hasOwnProperty(x.hour)) {
            _obj[x.hour].push(x);
          } else {
            _obj[x.hour] = [x];
          }
        });
        //
        factorArray.forEach((x) => {
          let xyz = _data.find((a) => a["d"] == x);

          if (Math.sign(parseFloat(xyz.a)) == -1) {
            _obj[x] = "0.00";
          } else {
            _obj[x] = xyz.a;
          }
        });
        datas.push(_obj);
      });
      //END-this one to form the final form of the array=> to the grid

      //this is for the dynamic header of the grid- and set data source
      if (this.dynamicHeader.length <= 0) {
        this.dynamicHeader.push(
          {
            field: "machine_id",
            width: 50,
            title: "machine_id",
            alignment: "right",
          },

          {
            field: "power_off",
            width: 90,
            title: "power_off",
            alignment: "right",
          },
          {
            field: "heating",
            width: 90,
            title: "heating",
            alignment: "right",
          },
          {
            field: "operated",
            width: 90,
            title: "operated",
            type: "number",
            alignment: "right",
          },
          {
            field: "none_operated",
            width: 90,
            title: "none_operated",
            type: "number",
            alignment: "right",
          }
        );

        // data = _.sortBy(data, "type");
        //console.log(data);
        let dynamic_header = _.keys(_.groupBy(headerData, "type"));
        if (dynamic_header[0] == "none_operating") {
          dynamic_header.reverse();
        }
        // console.log();
        //  data.reverse();
        dynamic_header.forEach((e) => {
          this.dynamicHeader.push({
            field: e,
            width: 70,
            title: "%" + e,
            alignment: "right",
          });
        });
        // for (var key in _.groupBy(headerData, "type")) {
        //   if (_.groupBy(headerData, "type").hasOwnProperty(key)) {

        //   }
        // }
        for (let index = 8; index < 24; index++) {
          this.dynamicHeader.push({
            field: index.toString(),
            width: 55,
            title: index.toString(),
            type: "html",
            alignment: "center",
            cellsrenderer: this.myCellHTML,
          });
        }
        for (let index = 0; index < 8; index++) {
          this.dynamicHeader.push({
            field: index.toString(),
            width: 55,
            title: index.toString(),
            type: "html",
            alignment: "center",
            cellsrenderer: this.myCellHTML,
          });
        }
        // console.log(datas);

        this.$refs.grdFactors.setDataSource(datas);
      }
      //END-this is for the dynamic header of the grid- and set data source

      /////***********END GRID'S ARRAY*************/////

      // await this.wait(60000);
      // this.onSearch();
    },
    async onSearch2() {
      if (this.activeForm2 !== this.activeForm) return;
      if (this.dt_from != moment(new Date()).format("YYYYMMDD")) clearInterval(this.interval);
      this.progressValue = 0;
      this.maxValue = 6;
      let curTime = await this._callProcedure("mes_sel_sys_time", [""], "Y");
      this.progressValue++;
      this.getCurrentTime(curTime[0].YYYYMMDDHHmm);
      this.machine_list = await this._callProcedure("mes_sel_mes_machine", [""], "Y");
      this.progressValue++;
      this.try_out = await this._callProcedure("MES_SEl_TRY_OUT", [this.dt_from]);
      this.progressValue++;
      this.plan_down_time = await this._callProcedure("MES_SEl_PLAN_DOWN_TIME_V2", [this.dt_from]);
      this.progressValue++;
      let data = await this._callProcedure("mes_sel_meca030_v4", [this.dt_from], "Y");
      this.progressValue++;
      let nextDay = moment(this.dt_from).add(1, "days").format("YYYYMMDD");
      let data2 = await this._callProcedure("mes_sel_meca030_v5", [nextDay], "Y");
      this.progressValue++;

      let resultData = await this.setData([...data, ...data2]);
      this.sumPowerOff = 0;
      this.sumNonOperating = 0;
      this.sumOperating = 0;
      this.sumPreheating = 0;
      this.sumPlannedDowntime = 0;
      this.sumTryOut = 0;
      resultData.forEach(data => {
        this.sumPowerOff += data.POWER_OFF;
        this.sumNonOperating += data.NON_OPERATING;
        this.sumOperating += data.OPERATING;
        this.sumPreheating += data.PREHEATING;
        this.sumPlannedDowntime += data.PLANNED_DOWNTIME;
      });
      resultData.unshift(this.setHeader());
      this.$refs.grdFactors.setDataSource(resultData);
      this.progressValue = 0;
      return;
    },
    setData(allData) {
      let dataList = [];

      this.machine_list.forEach((machine) => {
        let YYYYMMDDHHmm = this.dt_from + "0800";
        let dateNext = moment(YYYYMMDDHHmm, "YYYYMMDDHHmm").add(1, "days").format("YYYYMMDDHHmm");
        let dateNow = moment(new Date()).format("YYYYMMDDHHmm");

        while (YYYYMMDDHHmm < dateNext) {
          let hour = moment(YYYYMMDDHHmm, "YYYYMMDDHHmm")._d.getHours();
          let min = moment(YYYYMMDDHHmm, "YYYYMMDDHHmm")._d.getMinutes();
          let status = "";
          if (YYYYMMDDHHmm > dateNow) {
            status = "blank";
          } else {
            let data = allData.find((data) => data.YYYYMMDDHHmm == YYYYMMDDHHmm && data.machine_id == machine.id);
            // seq----status--------------code------code name
            // 1	    try_out             6       --OPERATING -- TRY_OUT
            // 2	    operating           3         OPERATING
            // 3	    preheating          4         PREHEATING
            // 4	    planned_downtime    5       --PLANNED_DOWNTIME
            // 5	    non_operating       2         NON-OPERATING
            // 6	    power_off           1         POWER_OFF
            if (data) {
              status = data.status;
            }
            //  Set TRY_OUT
            if (["OPERATING", "PREHEATING"].find((s) => s == status)) {
              this.try_out.forEach((try_out) => {
                if (machine.id == try_out.MACHINE_ID && YYYYMMDDHHmm >= try_out.FR_DATE && YYYYMMDDHHmm <= try_out.TO_DATE) {
                  status = "TRY_OUT";
                }
              });
            }
            //  Set PLANNED_DOWNTIME
            if (!["OPERATING", "PREHEATING", "TRY_OUT"].find((s) => s == status)) {
              this.plan_down_time.forEach((plan_down_time) => {
                if (machine.id == plan_down_time.MACHINE_ID && YYYYMMDDHHmm >= plan_down_time.FR_DATE && YYYYMMDDHHmm <= plan_down_time.TO_DATE) {
                  status = "PLANNED_DOWNTIME";
                }
              });
            }
            //  Set LOSS
            let minutesCheck = 10;
            let dateCheck = moment(moment(YYYYMMDDHHmm, "YYYYMMDDHHmm").toDate()).add(minutesCheck, "minutes").format("YYYYMMDDHHmm");
            if (
              (!status || status == "PLANNED_DOWNTIME") &&
              String(hour).padStart(2, "0") + String(min).padStart(2, "0") != "0800" &&
              (dateCheck > dateNow ||
                (!status ? allData.find((data) => data.machine_id == machine.id &&
                            data.YYYYMMDDHHmm >= YYYYMMDDHHmm &&
                            data.YYYYMMDDHHmm <= dateCheck &&
                            ["OPERATING", "PREHEATING", "NON-OPERATING"].find((s) => s == data.status))
                        : allData.find((data) => data.machine_id == machine.id &&
                            data.YYYYMMDDHHmm >= YYYYMMDDHHmm &&
                            data.YYYYMMDDHHmm <= dateCheck &&
                            ["OPERATING", "PREHEATING"].find((s) => s == data.status)) &&
                dataList.slice(-1)[0].status != "PLANNED_DOWNTIME"))
            ) {
              status = dataList.slice(-1)[0].status;
            }
            //  Set POWER_OFF
            if (!status) {
              status = "POWER_OFF";
            }
          }
          dataList.push({
            machine_id: machine.id,
            hour: hour,
            min: min,
            status: status,
            datetime: YYYYMMDDHHmm,
          });
          YYYYMMDDHHmm = moment(moment(YYYYMMDDHHmm, "YYYYMMDDHHmm").toDate()).add(1, "minutes").format("YYYYMMDDHHmm");
        }
      });

      let datas = this.calculateArray(_.groupBy(dataList, "machine_id"));
      let newDatas = JSON.parse(JSON.stringify(datas));
      newDatas.forEach((e, i) => {
        newDatas[i]["machine_id"] = e[0].length ? e[0][0]["machine_id"] : "";
        newDatas[i].forEach((_e, j) => {
          newDatas[i][j] = this.minCalculation(newDatas[i][j]);
        });
      });

      for (let i = 0; i < newDatas.length; i++) {
        const e = newDatas[i];
        let property = this.calculateDataPercent(e);
        //e.machine_id = i + 1;
        e.OPERATING = property.OPERATING;
        e.PLANNED_DOWNTIME = property.PLANNED_DOWNTIME;
        e.NON_OPERATING = property.NON_OPERATING;
        e.POWER_OFF = property.POWER_OFF;
        e.PREHEATING = property.PREHEATING;
        e.OPERATING_PER = this._formatNumber(property.OPERATING_PER, 1) + " %";
        e.NON_OPERATING_PER = this._formatNumber(property.NON_OPERATING_PER, 1) + " %";
      }

      return newDatas;
    },
    setHeader() {
      this.dynamicHeader = [];
      if (this.dynamicHeader.length <= 0) {
        this.dynamicHeader.push(
          {
            field: "machine_id",
            width: "2.5%",
            title: "",
            alignment: "right",
            cellclassname: this.cellClassName,
          },
          {
            field: "POWER_OFF",
            width: "3.5%",
            title: "",
            type: "number",
            alignment: "right",
            cellclassname: this.cellClassName,
          },
          {
            field: "PREHEATING",
            width: "3.5%",
            title: "",
            type: "number",
            alignment: "right",
            cellclassname: this.cellClassName,
          },
          {
            field: "OPERATING",
            width: "3.5%",
            title: "",
            type: "number",
            alignment: "right",
            cellclassname: this.cellClassName,
          },
          {
            field: "NON_OPERATING",
            width: "3.5%",
            title: "",
            type: "number",
            alignment: "right",
            cellclassname: this.cellClassName,
          },
          {
            field: "PLANNED_DOWNTIME",
            width: "3.5%",
            title: "",
            // type: "number",
            //format: "###,###,###.##",
            cellclassname: this.cellClassName,
            alignment: "right",
          },
          {
            field: "OPERATING_PER",
            width: "4%",
            title: "",
            // type: "number",
            // format: "###,###,###.##",
            cellclassname: this.cellClassName,
            alignment: "right",
          },
          {
            field: "NON_OPERATING_PER",
            width: "4%",
            title: "",
            // type: "number",
            //format: "###,###,###.##",
            cellclassname: this.cellClassName,
            alignment: "right",
          }
        );
        for (let index = 8; index < 24; index++) {
          this.dynamicHeader.push({
            field: index.toString(),
            width: "3%",
            title: "",
            type: "html",
            alignment: "center",
            cellsrenderer: this.myCellHTML,
            cellclassname: this.cellClassNoBorder,
          });
        }
        for (let index = 0; index < 8; index++) {
          this.dynamicHeader.push({
            field: index.toString(),
            width: "3%",
            title: "",
            type: "html",
            alignment: "center",
            cellsrenderer: this.myCellHTML,
            cellclassname: index != 7 ? this.cellClassNoBorder : null,
          });
        }
      }
      let headerItem = {};
      for (let i = 0; i < 24; i++) {
        headerItem[i] = [
          {
            type: "blank2",
            time: 60,
            machine_id: i,
          },
        ];
      }
      headerItem["NON_OPERATING"] = "non_op";
      headerItem["NON_OPERATING_PER"] = "non_op_per";
      headerItem["OPERATING"] = "operated";
      headerItem["OPERATING_PER"] = "operated_per";
      headerItem["POWER_OFF"] = "pw_off";
      headerItem["PREHEATING"] = "pre_heat";
      headerItem["PLANNED_DOWNTIME"] = "planned_downtime";
      headerItem["machine_id"] = "machine_id";

      return headerItem;
    },
    cellClick(data) {
      if(data.rowindex == 0) return;
      let cellData = data.value;
      if (cellData[0]) {
        if (cellData[0].type && cellData[0].type != "blank") {
          let newCell = JSON.parse(JSON.stringify(cellData));
          newCell = _.groupBy(newCell, "type");
          let result = [];
          let dataTimeline = [];

          for (const key in newCell) {
            if (Object.hasOwnProperty.call(newCell, key)) {
              dataTimeline = [...dataTimeline, ...newCell[key]]
            }
          }
          dataTimeline = dataTimeline.filter(data => data.type != "blank")
          dataTimeline = _.orderBy(dataTimeline, ["start"], ["asc"]);
          let startTimeLine = dataTimeline[0];
          let endTimeLine = dataTimeline.slice(-1)[0];

          startTimeLine = this.findTimeLine(startTimeLine, data.data, "start");
          endTimeLine = this.findTimeLine(endTimeLine, data.data, "end");

          dataTimeline[0].hourStart = startTimeLine.hour;
          dataTimeline[0].start = startTimeLine.start;
          dataTimeline[dataTimeline.length - 1].hourEnd = endTimeLine.hour;
          dataTimeline[dataTimeline.length - 1].end = endTimeLine.end;

          let bgColor="#fff";
          dataTimeline.forEach(dt => {
            switch (dt.type) {
              case "TRY_OUT":
                bgColor = "try_out";
                break;
              case "OPERATING":
                bgColor = "operating";
                break;
              case "PREHEATING":
                bgColor = "pre_heating";
                break;
              case "PLANNED_DOWNTIME":
                bgColor = "plan_down";
                break;
              case "NON-OPERATING":
                bgColor = "non_operating";
                break;
              case "POWER_OFF":
                bgColor = "power_off";
                break;
            }

            if(dt.type != "blank"){
              let hourStart = String(typeof dt.hourStart == "number" ? dt.hourStart : dt.hour).padStart(2, "0");
              let minuteStart = String(dt.start).padStart(2, "0");
              let hourEnd = String(typeof dt.hourEnd == "number" ? dt.hourEnd : dt.hour).padStart(2, "0");
              let minuteEnd = String(dt.end).padStart(2, "0");

              let dateStart = hourStart >= 8 ? moment(this.dt_from).format("YYYYMMDD") : moment(this.dt_from).add(1, "days").format("YYYYMMDD");
              let dateEnd = hourEnd >= 8 ? moment(this.dt_from).format("YYYYMMDD") : moment(this.dt_from).add(1, "days").format("YYYYMMDD");

              result.push({
                type: dt.type,
                time: hourStart + ":" + minuteStart + " - " + hourEnd + ":" + minuteEnd,
                minutes: this.noneWorkingTime(dateStart, hourStart + ":" + minuteStart, dateEnd, hourEnd + ":" + minuteEnd),
                bgColor: bgColor,
              });
            }
          });
          this.tooltipData = {
            line: cellData[0].machine_id,
            cellValue: result,
          };

          let x = data.e.args.originalEvent.pageX;
          let y = data.e.args.originalEvent.pageY;
          this.$refs.myMenuSetting2.open(cellData[0].hour >= 8 ? x : x - 410, cellData[0].machine_id < 10 ? y : y - (32 * (result.length - 1)));
        }
      }
    },
    noneWorkingTime(frDate, frTime, toDate, toTime) {
      var dateFR = new Date(frDate.substring(0, 4), frDate.substring(4, 6) - 1, frDate.substring(6, 8), frTime.substring(0, 2), frTime.substring(3, 5));
      var dateTO = new Date(toDate.substring(0, 4), toDate.substring(4, 6) - 1, toDate.substring(6, 8), toTime.substring(0, 2), toTime.substring(3, 5));
      var minutes = Math.floor(Math.abs(dateTO - dateFR) / 60000) + 1;
      return minutes;
    },
    findTimeLine(timeLine, data, type){
      if(type == "start"){
        while ((timeLine.hour <  8 ? timeLine.hour + 24 : timeLine.hour) - 8 > 0 &&
        data[timeLine.hour == 0 ? 23 : (timeLine.hour - 1)].slice(-1)[0].type == timeLine.type) {
          timeLine = data[timeLine.hour == 0 ? 23 : (timeLine.hour - 1)].slice(-1)[0];
          if (data[timeLine.hour].length != 1) break;
        }
      }
      else if(type == "end"){
        while ((timeLine.hour <  8 ? timeLine.hour + 24 : timeLine.hour) < 31 &&
        data[timeLine.hour == 23 ? 0 : (timeLine.hour + 1)].filter(dt => dt.type != "blank").length &&
        data[timeLine.hour == 23 ? 0 : (timeLine.hour + 1)].filter(dt => dt.type != "blank")[0].type == timeLine.type) {
          timeLine = data[timeLine.hour == 23 ? 0 : (timeLine.hour + 1)][0];
          if (data[timeLine.hour].length != 1) break;
        }
      }
      return timeLine;
    },
    shownMenu(){
      this.isShowMenu = true;
    },
    closedMenu(){
      this.isShowMenu = false;
    },
    cellClassName(row, columnfield, value, rowdata) {
      switch (value) {
        case "machine_id":
          return "machine_id";
          break;
        case "pw_off":
          return "power_off";
          break;
        case "pre_heat":
          return "pre_heating";
          break;
        case "operated":
          return "operating";
          break;
        case "non_op":
          return "non_operating";
          break;
        case "operated_per":
          return "op_per";
          break;
        case "non_op_per":
          return "non_op_per";
          break;
        case "planned_downtime":
          return "plan_down";
          break;
        default:
          break;
      }
      return this.cellClassStatus(rowdata);
    },
    cellClassNoBorder(row, columnfield, value, rowdata) {
      if (!(this.dt_from == moment(new Date()).format("YYYYMMDD") && columnfield.padStart(2, "0") == moment(new Date()).subtract(1, "hours").format("HH"))) {
        return "no_border";
      }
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
              break;
            case "NON-OPERATING":
            case "NO-OPERATION":
              data[key].forEach((e) => {
                result.NON_OPERATING += e.time;
              });
              break;
            case "PLANNED_DOWNTIME":
              data[key].forEach((e) => {
                result.PLANNED_DOWNTIME += e.time;
              });
              break;
            case "STOPPED":
            case "POWER_OFF":
              data[key].forEach((e) => {
                result.POWER_OFF += e.time;
              });
              break;
            case "PREHEATING":
              data[key].forEach((e) => {
                result.PREHEATING += e.time;
              });
              break;
          }
        }
      }
      result.OPERATING_PER = ((result.OPERATING + result.PREHEATING) / (result.OPERATING + result.PREHEATING + result.PLANNED_DOWNTIME + result.NON_OPERATING + result.POWER_OFF)) * 100;
      result.NON_OPERATING_PER =
        ((result.NON_OPERATING + result.POWER_OFF + result.PLANNED_DOWNTIME) / (result.OPERATING + result.PREHEATING + result.PLANNED_DOWNTIME + result.NON_OPERATING + result.POWER_OFF)) * 100;

      return result;
    },
    calculateArray(data) {
      //////////////////////////////////////
      let newData = [];
      for (const key in data) {
        if (Object.hasOwnProperty.call(data, key)) {
          const e = data[key];
          newData.push({
            machine_id: key,
            data: e,
          });
        }
      }
      let newData2 = [];
      newData.forEach((e) => {
        e.data = _.uniqBy(e.data, "datetime");
        for (let i = 0; i < e.data.length; i++) {
          const _e = e.data[i];

          try {
            let date = moment(_e.datetime, "YYYYMMDDHHmm").toDate();
            let min = date.getMinutes();
            let hour = date.getHours();
            e.data[i]["hour"] = parseInt(hour);
            e.data[i]["min"] = parseInt(min);
            newData2.push({
              machine_id: e.data[i].machine_id,
              type: e.data[i].status,
              hh: e.data[i].hour,
              min: e.data[i].min,
              // order: e.data[i].order,
            });
          } catch (error) {
            console.log(error);
          }
        }
      });

      newData2 = _.orderBy(newData2, ["machine_id", "hh", "min"], ["asc", "asc", "asc"]);

      let datas = this.reArrOrderFunction(newData2, "machine_id");
      for (let i = 0; i < datas.length; i++) {
        datas[i] = this.reArrOrderFunction(datas[i], "hh");
      }
      return datas;
    },
    reFillData(array) {
      let result = [];
      //  console.log(array)
      for (let i = array.length - 1; i > 0; i--) {
        const e = array[i];
        const _e = array[i - 1];

        if (e.hh - _e.hh > 1) {
          if (e.machine_id == _e.machine_id) {
            // console.log(_e.hh+"_"+_e.machine_id+"_"+_e.min +"-"+e.hh+"_"+e.machine_id+"_"+e.min)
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
          if (this.date_current > this.date_chose) {
            for (let j = 1; j <= 60; j++) {
              for (let k = _e.hh + 1; k <= 23; k++) {
                result.push({
                  hh: k,
                  machine_id: _e.machine_id,
                  min: j,
                  type: "unknown",
                });
              }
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
      // console.log(result)
      return result;
    },
    minCalculation(array) {
      let result = [];
      let temp = [];
      let machine_id = array[0].machine_id;
      let start = 0;
      let end = 0;
      for (let i = 0; i < array.length; i++) {
        if (i < array.length - 1) {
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
        } else {
          const e = array[i];
          const _e = array[i - 1];
          if (_e.type != e.type) {
            temp.push({
              start: start,
              end: end,
            });
          }
        }

        
      }
      temp.forEach((e, i) => {
        result.push({
          machine_id: machine_id,
          hour: array[0].hh,
          type: array[e.start].type,
          time: array[e.end].min - array[e.start].min == 0 ? 1 : temp.length === 1 ? 60 : array[e.end].min - array[e.start].min + 1, // array[e.end].min - array[e.start].min == 0 ? 1 : array[e.end].min - array[e.start].min + 1,
          start: e.start,
          end: e.end,
        });
      });
      //console.log("arr",array)
      //console.log("temp",temp)
      //console.log("result",result)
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
    bigImg(x) {
      console.log(x);
    },
    myCellHTML(row, column, value, cellhtml) {
      //this fuction is to create a html string for the chart to render in the grid
      let html_children = "";
      let sumTime = 0;
      try {
        // console.log(value);
        sumTime = value.reduce((n, { time }) => n + time, 0);
        // console.log(sumTime);
      } catch (error) {}

      for (let i = 0; i < value.length; i++) {
        const e = value[i];
        let color = "";
        if (this.dt_from >= "20221109") {
          switch (e.type) {
            case "DEVICE_AVAILABLE":
              color = "#329ef4";
              break;
            case "OPERATING":
              color = "#329ef4";
              break;
            case "TRY_OUT":
              color = "#a438b6";
              break;
            case "NON-OPERATING":
              color = "#ff6060";
              break;
            case "NO-OPERATION":
              color = "#ff6060";
              break;
            case "unknown":
            case "STOPPED":
              color = "#a6a6a6";
              break;
            case "POWER_OFF":
              color = "#a6a6a6";
              break;
            case "PREHEATING":
              color = "#fb9514";
              break;
            case "blank":
              color = "white";
              break;
            case "blank2":
              color = "#88d6e2";
              break;
            case "PLANNED_DOWNTIME":
              color = "#5ab55e";
              break;
          }
        } else {
          // console.log(e.type)
          switch (e.type) {
            case "operating":
              color = "#329ef4";
              break;
            case "none_operating":
              color = "#ff6060";
              break;
            case "blank":
              color = "#e4ccfc";
              break;
          }
        }
        if (value.length <= 1) {
          if (e.type == "blank2") {
            html_children = html_children + "<div style='background-color:" + color + ";height:50%; width:" + 100 + "% ;text-align:center !important' >" + e.machine_id + "</div>";
          } else {
            html_children = html_children + "<div style='background-color:" + color + ";height:50%; width:" + 100 + "%!important' ></div>";
          }
        } else {
          if (value.length >= 2 && i === value.length - 1) {
            html_children = html_children + "<div style='background-color:" + color + ";height:50%; width:" + Math.floor((e.time / 60) * 100 + ((60 - sumTime) / 60) * 100) + "%!important'></div>";
          } else {
            html_children = html_children + "<div style='background-color:" + color + ";height:50%; width:" + (e.time / 60) * 100 + "%!important'></div>";
          }
        }
      }
      let html = `<div style="border: 0; height:100%;width:100%" class="d-flex align-center">` + html_children + `</div>`;
      return html;
    },
    renderColor(type) {
      // console.log("renderColor:", type)
      switch (type) {
        case "DEVICE_AVAILABLE":
          return "#329ef4";
        case "OPERATING":
          return "#329ef4";
        case "TRY_OUT":
          return "#a438b6";
        case "NON-OPERATING":
          return "#ff6060";
        case "NO-OPERATION":
          return "#ff6060";
        case "unknown":
        case "STOPPED":
          return "#a6a6a6";
        case "POWER_OFF":
          return "#a6a6a6";
        case "PREHEATING":
          return "#fb9514";
        case "blank":
          return "white";
        case "blank2":
          return "#88d6e2";
        case "PLANNED_DOWNTIME":
          return "#5ab55e";
      }
    },
  },
};
/*==================================================================== END export default  ========================================================================================*/
</script>
<!-- ================================================================= END SCRIPT  ============================================================================================== -->

<style>
.power_off {
  background-color: #a6a6a6 !important;
}

.operating {
  background-color: #329ef4 !important;
}

.non_operating {
  background-color: #ff6060 !important;
}

.pre_heating {
  background-color: #fb9514 !important;
}

.future {
  background-color: #e4ccfc !important;
}

.try_out {
  background-color: #a438b6 !important;
}

.plan_down {
  background-color: #5ab55e !important;
}

.op_per {
  background-color: #30869a !important;
}

.non_op_per {
  background-color: #9658c6 !important;
}

.machine_id {
  background-color: #44566f !important;
}

.normal {
  background-color: #44566f !important;
}

.no_border {
  border-right: 0 !important;
  border-left: 0 !important;
}
</style>
