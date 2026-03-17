<!-- ================================================================= BEGIN DESIGN LAYOUT======================================================================================= -->
<template>
  <v-container fluid class="py-0 px-1" v-resize="onResize">
    <v-card>
      <v-row dense align="center" justify="space-between">
        <v-col cols="12">
          <v-card>
            <v-container fluid class="py-0">
              <div class="d-flex flex-column justify-center">
                <v-container fluid class="py-0">
                  <v-row dense align="center" justify="space-between">
                    <v-col lg="2" cols="12">
                      <DxDateBox dense type="date" v-model="date_watch" :label="$t('date_from')" :placeholder="$t('date_from')" :hint="$t('date_from')" @valueChanged="changedFromDate" class="pr-2" />
                    </v-col>
                    <v-col lg="1" cols="12" class="d-flex">
                      <BaseButton icon_type="search" :btn_text="$t('search')" :disabled="false" @onclick="onSearch" />
                    </v-col>

                    <v-col lg="1" cols="12">
                      <v-btn color="primary6" icon @click="maximizeScreen">
                        <v-icon>{{ !isMaximized ? "mdi-window-maximize" : "mdi-window-restore" }}</v-icon>
                      </v-btn>
                    </v-col>

                    <v-col cols="8" class="pr-3">
                      <v-container fluid class="pa-0">
                        <v-row dense align="stretch">
                          <v-col>
                            <v-btn block dark depressed class="power_off" large>
                              <span class="font-weight-bold">{{ $t("power_off") }}</span>
                            </v-btn>
                          </v-col>
                          <v-col>
                            <v-btn block dark depressed class="non_operating" large>
                              <span class="font-weight-bold">{{ $t("non_operating") }}</span>
                            </v-btn>
                          </v-col>
                          <v-col>
                            <v-btn block dark depressed class="operating" large>
                              <span class="font-weight-bold">{{ $t("operating") }}</span>
                            </v-btn>
                          </v-col>
                          <v-col>
                            <v-btn block dark depressed class="pre_heating" large>
                              <span class="font-weight-bold">{{ $t("preheating") }}</span>
                            </v-btn>
                          </v-col>
                          <v-col>
                            <v-btn block dark depressed class="try_out" large>
                              <span class="font-weight-bold">{{ $t("try_out") }}</span>
                            </v-btn>
                          </v-col>
                          <v-col>
                            <v-btn block dark depressed class="plan_down" large>
                              <span class="font-weight-bold">{{ $t("planned_downtime") }}</span>
                            </v-btn>
                          </v-col>
                        </v-row>
                      </v-container>
                    </v-col>
                  </v-row>
                </v-container>
              </div>
            </v-container>
          </v-card>
        </v-col>
      </v-row>
      <v-row dense align="stretch" justify="space-between">
        <v-col cols="12">
          <v-card flat>
            <BaseTabs ref="baseTabsRefs">
              <BaseTab :name="$t('Casting operation rate')" tabname="data_table" :eager="false">
                <BaseGridView ref="grdFactors" :header="dynamicHeader" sel_procedure="" :multiselect="true" :headertype="1" :hideHeader="true" :filter_paras="[]" :height="gridHeight" @cellClick="cellClick" :enableTooltip="false" />
              </BaseTab>
            </BaseTabs>
          </v-card>
        </v-col>
      </v-row>
    </v-card>
    <jqxmenu ref="myMenuSetting2" :width="250" :mode="'popup'" :autoOpenPopup="false" z-index="900">
      <table style="width: 98%; height: 99%" border="1" cellspacing="1" cellspadding="1">
        <tbody>
          <tr>
            <td style="text-align: left">Line: {{ tooltipData.line }}</td>
          </tr>
          <tr>
            <td style="text-align: left">Time: {{ tooltipData.time }}</td>
          </tr>
          <tr v-for="(item, idx) in tooltipData.cellValue" :key="idx">
            <td style="text-align: left">{{ item.type }}: {{ item.totalTime }} minutes</td>
          </tr>
        </tbody>
      </table>
      <!-- <ul>
                <li id="refresh"> {{$t('abc')}} </li>
                <li id="resize_column"> {{$t('abc')}} </li>
            </ul> -->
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
  components: {},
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
    try_out_x: null,
    try_out_y: null,
    plan_down_time: null,
    date_current: "",
    date_check: "",
    date_chose: "",
    isMaximized: false,
    hour_current: "",
    min_current: "",
    date_after: "",
    /////////////
    tooltipData: {
      line: "",
      time: "",
      cellValue: [],
    },
  }),
  /*############### created #######################*/
  created() {
    this.changedFromDate(new Date());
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
      return this._calculateHeight(this.formContainerHeight,85);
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
    this.autoRefresh();
  },

  /*############### methods #######################*/
  methods: {
    autoRefresh() {
      this.interval = setInterval(() => {
        this.$refs.myMenuSetting2.close();
        this.onSearch();
      }, 60 * 1000);
    },
    maximizeScreen() {
      this.isMaximized = !this.isMaximized;
      if (this.isMaximized) {
        this.$nuxt.$emit("changeLayout", "monitoring");
      } else {
        this.$nuxt.$emit("changeLayout", "default");
      }
    },
    /////////////////test///////////
    changedFrom(x) {
      this.date_from = x.value;
      console.log(x.value);
    },
    changedTo(x) {
      this.date_to = x.value;
      console.log(x.value);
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
      if (this.dt_from >= "20221109") {
        this.dynamicHeader = [];
        this.onSearch2();
      } else {
        this.onSearch1();
      }
    },
    async onSearch1() {
      if(this.activeForm2 !== this.activeForm) return;
      this.dynamicHeader = [];
      let curTime = await this._callProcedure("mes_sel_sys_time", [""], "Y");
      // console.log(curTime)
      this.getCurrentTime(curTime[0].datetime);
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
      if(this.activeForm2 !== this.activeForm) return;
      let curTime = await this._callProcedure("mes_sel_sys_time", [""], "Y");
      // console.log(curTime)
      this.getCurrentTime(curTime[0].datetime);

      let data = await this._callProcedure("mes_sel_meca030_v2", [this.dt_from], "Y");
      this.try_out_x = await this._callProcedure("MECA030_CASTING_OPERATION_RATE_TR", [this.dt_from, "X"]);
      this.try_out_y = await this._callProcedure("MECA030_CASTING_OPERATION_RATE_TR", [this.dt_from, "Y"]);
      this.plan_down_time = await this._callProcedure("MES_SEl_PLAN_DOWN_TIME", [this.dt_from]);
      // console.log(this.plan_down_time);
      data = _.groupBy(data, "machine_id");
      let nextDay = moment(this.dt_from).add(1, "days").format("YYYYMMDD");

      let data2 = await this._callProcedure("mes_sel_meca030_v3", [nextDay], "Y");
      data2 = _.groupBy(data2, "machine_id");

      //console.log(data2);

      if (this.dynamicHeader.length <= 0) {
        this.dynamicHeader.push(
          {
            field: "machine_id",
            width: "5%",
            title: "",
            alignment: "right",
            cellclassname: this.cellClassName,
          },

          {
            field: "POWER_OFF",
            width: "5%",
            title: "",
            type: "number",
            alignment: "right",
            cellclassname: this.cellClassName,
          },
          {
            field: "PREHEATING",
            width: "5%",
            title: "",
            type: "number",
            alignment: "right",
            cellclassname: this.cellClassName,
          },
          {
            field: "OPERATING",
            width: "5%",
            title: "",
            type: "number",
            alignment: "right",
            cellclassname: this.cellClassName,
          },
          {
            field: "NON_OPERATING",
            width: "5%",
            title: "",
            type: "number",
            alignment: "right",
            cellclassname: this.cellClassName,
          },
          {
            field: "PLANNED_DOWNTIME",
            width: "6%",
            title: "",
            // type: "number",
            //format: "###,###,###.##",
            cellclassname: this.cellClassName,
            alignment: "right",
          },
          {
            field: "OPERATING_PER",
            width: "6%",
            title: "",
            // type: "number",
            // format: "###,###,###.##",
            cellclassname: this.cellClassName,
            alignment: "right",
          },
          {
            field: "NON_OPERATING_PER",
            width: "6%",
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
            width: 35,
            title: "",
            type: "html",
            alignment: "center",
            cellsrenderer: this.myCellHTML,
          });
        }
        for (let index = 0; index < 8; index++) {
          this.dynamicHeader.push({
            field: index.toString(),
            width: 35,
            title: "",
            type: "html",
            alignment: "center",
            cellsrenderer: this.myCellHTML,
          });
        }
      }
      let headerItem = {};
      for (let i = 0; i < 24; i++) {
        headerItem[i] = [
          {
            type: "blank2",
            time: 60,
            mc: i,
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
      headerItem["machine_id"] = "mc_id";

      let resultData = this.setData(data, data2);

      // console.log(resultData);


      resultData.unshift(headerItem);
      this.$refs.grdFactors.setDataSource(resultData);
      //console.log("resultData:", resultData)
    },
    cellClick(data) {
      let cellData = data.value;
      if (cellData[0]) {
        if (cellData[0].type != "blank" && cellData[0].type) {
          let newCell = JSON.parse(JSON.stringify(cellData));
          newCell = _.groupBy(newCell, "type");
          //console.log(newCell)
          let result = [];
          for (const key in newCell) {
            if (Object.hasOwnProperty.call(newCell, key)) {
              const e = newCell[key];
              let total = 0;
              e.forEach((_e) => {
                total = total + _e.time;
              });
              result.push({
                type: key,
                totalTime: total,
              });
            }
          }
          let nextDay = moment(this.dt_from).add(1, "days").format("YYYYMMDD");
          let cellTime = moment(this.dt_from).format("YYYY-MM-DD");
          let cellTime2 = moment(nextDay).format("YYYY-MM-DD");
          let finalTime = "";
          if (cellData[0].hour >= 8) {
            finalTime = cellTime + " / " + (parseInt(cellData[0].hour) - 1) + ":00" + "~" + cellData[0].hour + ":00";
          } else {
            if (parseInt(cellData[0].hour) == 0) {
              finalTime = cellTime2 + " / " + "23" + ":00" + "~" + cellData[0].hour + ":00";
            } else {
              finalTime = cellTime2 + " / " + (parseInt(cellData[0].hour) - 1) + ":00" + "~" + cellData[0].hour + ":00";
            }
          }

          this.tooltipData = {
            line: cellData[0].mc,
            time: finalTime,
            cellValue: result,
          };

          let x = data.e.args.originalEvent.pageX;
          let y = data.e.args.originalEvent.pageY;
          this.$refs.myMenuSetting2.open(x, y);
        }
      }
    },

    cellClassName(row, columnfield, value, rowdata) {
      switch (value) {
        case "mc_id":
          return "mc_id";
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
    setData(data, data2) {
      let datas = this.calculateArray(data);
      let datas2 = this.calculateArray(data2);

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

      //console.log(newDatas)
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

        // e.POWER_OFF_PER=this._formatNumber(property.POWER_OFF_PER, 1)+" %"
        // e.PREHEATING_PER=this._formatNumber(property.PREHEATING_PER, 1)+" %"
      }

      //console.log(this.calculateDataPercent(newDatas[0]));
      //console.log(this.calculateDataPercent(newDatas[1]));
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
        /* newData2.push({
          machine_id: 16,
          type: "",
          hh: 0,
          min: 0,
        })
        newData2.push({
          machine_id: 17,
          type: "",
          hh: 0,
          min: 0,
        })
        newData2.push({
          machine_id: 18,
          type: "",
          hh: 0,
          min: 0,
        })
        newData2.push({
          machine_id: 19,
          type: "",
          hh: 0,
          min: 0,
        })
        newData2.push({
          machine_id: 20,
          type: "",
          hh: 0,
          min: 0,
        }) */
      });

      //== console.log(newData2);
      let leftOver = this.reFillData(newData2);

      leftOver.forEach((e) => {
        newData2.push(e);
      });

      newData2 = _.orderBy(newData2, ["machine_id", "hh", "min"], ["asc", "asc", "asc"]);      
      // console.log("plan_down_time:", this.plan_down_time)      
      for (let i = 0; i < this.plan_down_time.length; i++) {
        const e = this.plan_down_time[i];
        let mc = parseInt(e.LINE_ID);
        let fromHH = 0;
        let toHH = 0;
        let fromMin = 0;
        let toMin = 0;

        let nextDay = moment(this.dt_from).add(1, "days").format("YYYYMMDD");

        fromHH = parseInt(e.FR_TIME.substr(0, 2));
        toHH = parseInt(e.TO_TIME.substr(0, 2));
        fromMin = parseInt(e.FR_TIME.substr(3, 2));
        toMin = parseInt(e.TO_TIME.substr(3, 2));
        
        if (e.FR_DT < this.dt_from && e.TO_DT > nextDay) {
          fromHH = 0;
          toHH = 24;
        } else if (e.FR_DT == this.dt_from) {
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

      //console.log("newData2-final:", newData2)
      // console.log(this.try_out)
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

      // console.log(datas)
      ////////////////////////////////////////////////////////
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
          time: array[e.end].min - array[e.start].min == 0 ? 1 : temp.length === 1 ? 60 : (array[e.end].min - array[e.start].min + 1), // array[e.end].min - array[e.start].min == 0 ? 1 : array[e.end].min - array[e.start].min + 1,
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
      const sumTime = value.reduce((n, {time}) => n + time, 0);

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
            html_children = html_children + "<div style='background-color:" + color + ";height:50%; width:" + 100 + "% ;text-align:center !important' >" + e.mc + "</div>";
          } else {
            html_children = html_children + "<div style='background-color:" + color + ";height:50%; width:" + 100 + "%!important' ></div>";
          }
        } else {          
          if(value.length >= 2 && i === value.length - 1) {
            html_children = html_children + "<div style='background-color:" + color + ";height:50%; width:" + Math.floor(((e.time / 60) * 100) + ((60-sumTime) / 60 *100)) + "%!important'></div>"
          } else {
            html_children = html_children + "<div style='background-color:" + color + ";height:50%; width:" + (e.time / 60) * 100 + "%!important'></div>";
          }          
        }
      }
      let html = `<div style="height:100%;width:100%" class="d-flex align-center">` + html_children + `</div>`;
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
    }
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

.mc_id {
  background-color: #44566f !important;
}

.normal {
  background-color: #44566f !important;
}
</style>
