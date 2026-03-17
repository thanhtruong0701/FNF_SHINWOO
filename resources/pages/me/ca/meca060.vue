<template>
<BaseWrapper>
  <v-container fluid class="py-0" v-resize="onResize">
    <v-row no-gutters align-content="stretch">
      <!-- Digital Clock -->
      <v-col cols="1">
        <BaseButton btn_type="icon" :icon_type="!isMaximized ? 'maximize' : 'minimize'" @onclick="maximizeScreen" class="pr-3" />
      </v-col>
      <v-col cols="8" class="d-flex align-center justify-center">
        <!-- Dashboard Item -->
        <v-row dense align="stretch">
            <v-col>
              <v-btn block dark depressed color="grey" x-small>
                <span class="font-weight-bold">{{$t("power_off")}}</span>
                <v-spacer></v-spacer>
                <span class="font-weight-bold">{{count1 + "/" + countTotal}}</span>
              </v-btn>
            </v-col>
            <v-col>
              <v-btn block dark depressed color="error" x-small>
                <span class="font-weight-bold">{{$t("non_operating")}}</span>
                <v-spacer></v-spacer>
                <span class="font-weight-bold">{{count2 + "/" + countTotal}}</span>
              </v-btn>
            </v-col>
            <v-col>
              <v-btn block dark depressed color="info" x-small>
                <span class="font-weight-bold">{{$t("operating")}}</span>
                <v-spacer></v-spacer>
                <span class="font-weight-bold">{{count3 + "/" + countTotal}}</span>
              </v-btn>
            </v-col>
            <v-col>
              <v-btn block dark depressed color="warning" x-small>
                <span class="font-weight-bold">{{$t("preheating")}}</span>
                <v-spacer></v-spacer>
                <span class="font-weight-bold">{{count4 + "/" + countTotal}}</span>
              </v-btn>
            </v-col>
            <v-col>
              <v-btn block dark depressed color="success" x-small>
                <span class="font-weight-bold">{{$t("planned_downtime")}}</span>
                <v-spacer></v-spacer>
                <span class="font-weight-bold">{{count5 + "/" + countTotal}}</span>
              </v-btn>
            </v-col>
            <v-col>
              <v-btn block dark depressed color="purple" x-small>
                <span class="font-weight-bold">{{$t("try_out")}}</span>
                <v-spacer></v-spacer>
                <span class="font-weight-bold">{{count6 + "/" + countTotal}}</span>
              </v-btn>
            </v-col>
          </v-row>
      </v-col>
      <v-col cols="3" class="d-flex align-center justify-end pr-3">
        <DigitalClock/>
      </v-col>
      <v-col cols="1">
        <v-row no-gutters align-content="stretch">
          <v-col cols="12" class="pr-3 pb-3">
            <div class="meca060_title_color_border">
              <table class="meca060_table">
                <tr>
                  <th class="meca060_th meca060_th_title">{{$t("machine")}}</th>
                </tr>
                <tr>
                  <th class="meca060_th meca060_th_title" style="height: 51px">{{$t("image")}}</th>
                </tr>
                <tr>
                  <th class="meca060_th meca060_th_title">{{$t("status")}}</th>
                </tr>
                <tr>
                  <th class="meca060_th meca060_th_title">{{$t("ci_mold")}}</th>
                </tr>
                <tr>
                  <th class="meca060_th meca060_th_title">{{$t("item_code")}}</th>
                </tr>
                <tr>
                  <th class="meca060_th meca060_th_title">{{$t("item_name")}}</th>
                </tr>
                <tr>
                  <th class="meca060_th meca060_th_title">{{$t("wi_plan")}}</th>
                </tr>
                <tr>
                  <th class="meca060_th meca060_th_title">{{$t("cavity")}}</th>
                </tr>
                <tr>
                  <th class="meca060_th meca060_th_title">{{$t("result_plan")}}</th>
                </tr>
                <tr>
                  <th class="meca060_th meca060_th_title">{{$t("accum_result_plan")}}</th>
                </tr>
                <tr>
                  <th class="meca060_th meca060_th_title">{{$t("production_result")}}</th>
                </tr>
                <tr>
                  <th class="meca060_th meca060_th_title">{{$t("opreation")}}</th>
                </tr>
                <tr>
                  <th class="meca060_th meca060_th_title">{{$t("machine_operating_rate")}}</th>
                </tr>
                <tr>
                  <th class="meca060_th meca060_th_title">{{$t("material_ingot")}}</th>
                </tr>
              </table>
            </div>
          </v-col>
          <v-col cols="12" class="pr-3 pb-3">
            <div class="meca060_title_color_border">
              <table class="meca060_table">
                <tr>
                  <th class="meca060_th meca060_th_title">{{$t("machine")}}</th>
                </tr>
                <tr>
                  <th class="meca060_th meca060_th_title" style="height: 51px">{{$t("image")}}</th>
                </tr>
                <tr>
                  <th class="meca060_th meca060_th_title">{{$t("status")}}</th>
                </tr>
                <tr>
                  <th class="meca060_th meca060_th_title">{{$t("ci_mold")}}</th>
                </tr>
                <tr>
                  <th class="meca060_th meca060_th_title">{{$t("item_code")}}</th>
                </tr>
                <tr>
                  <th class="meca060_th meca060_th_title">{{$t("item_name")}}</th>
                </tr>
                <tr>
                  <th class="meca060_th meca060_th_title">{{$t("wi_plan")}}</th>
                </tr>
                <tr>
                  <th class="meca060_th meca060_th_title">{{$t("cavity")}}</th>
                </tr>
                <tr>
                  <th class="meca060_th meca060_th_title">{{$t("result_plan")}}</th>
                </tr>
                <tr>
                  <th class="meca060_th meca060_th_title">{{$t("accum_result_plan")}}</th>
                </tr>
                <tr>
                  <th class="meca060_th meca060_th_title">{{$t("production_result")}}</th>
                </tr>
                <tr>
                  <th class="meca060_th meca060_th_title">{{$t("opreation")}}</th>
                </tr>
                <tr>
                  <th class="meca060_th meca060_th_title">{{$t("machine_operating_rate")}}</th>
                </tr>
                <tr>
                  <th class="meca060_th meca060_th_title">{{$t("material_ingot")}}</th>
                </tr>
              </table>
            </div>
          </v-col>
        </v-row>
      </v-col>
      <v-col cols="11">
        <v-row no-gutters align-content="stretch">
          <v-col cols="1" class="pr-3 pb-3" v-for="(item, index) in dataList" :key="index">
            <div :class="setColorBorder(item.STATUS_CODE)">
              <table class="meca060_table">
                <tr :class="setColorHeader(item.STATUS_CODE)">
                  <th class="meca060_th white--text">{{item.CODE}}</th>
                </tr>
                <tr>
                  <th class="meca060_th"><GwAvatar contain tile :isBufferImg="false" :size="50" :src="setImage(item.STATUS_CODE)" /></th>
                </tr>
                <tr>
                  <th class="meca060_th">{{item.STATUS}}</th>
                </tr>
                <tr>
                  <th class="meca060_th">{{item.MOLD_CODE}}</th>
                </tr>
                <tr>
                  <th class="meca060_th">{{item.ITEM_CODE}}</th>
                </tr>
                <tr>
                  <th class="meca060_th">{{item.ITEM_NAME}}</th>
                </tr>
                <tr>
                  <th class="meca060_th">{{item.WI_QTY}}</th>
                </tr>
                <tr>
                  <th class="meca060_th">{{item.CAVITY}}</th>
                </tr>
                <tr>
                  <th class="meca060_th">{{item.RESULT_QTY}}</th>
                </tr>
                <tr>
                  <th class="meca060_th">{{item.ACCUM_RESULT}}</th>
                </tr>
                <tr>
                  <th class="meca060_th">{{item.PROD_RESULT_RATE}}</th>
                </tr>
                <tr>
                  <th class="meca060_th">{{item.OPERATION_RATE}}</th>
                </tr>
                <tr>
                  <th class="meca060_th">{{item.MACHINE_RUN_RATE}}</th>
                </tr>
                <tr>
                  <th class="meca060_th">{{item.MATERIAL}}</th>
                </tr>
              </table>
            </div>
          </v-col>
        </v-row>
      </v-col>
      <v-col cols="12">
        <div class="row pl-1 pr-4">
          <div class="col px-2 py-0">
            <table class="meca060_table2">
              <tr>
                <th class="meca060_title_th2" colspan="2">{{$t("production_progress")}}</th>
              </tr>
              <tr>
                <th class="meca060_header_th2">{{$t("plan")}}</th>
                <th class="meca060_th2">{{this.valtable1_1}}</th>
              </tr>
              <tr>
                <th class="meca060_header_th2">{{$t("result")}}</th>
                <th class="meca060_th2">{{this.valtable1_2}}</th>
              </tr>
              <tr>
                <th class="meca060_header_th2">{{$t("productivity_rate")}}</th>
                <th class="meca060_th2">{{this.valtable1_3}}</th>
              </tr>
              <tr>
                <th class="meca060_header_th2">{{$t("deffect")}}</th>
                <th class="meca060_th2">{{this.valtable1_4}}</th>
              </tr>
              <tr>
                <th class="meca060_header_th2">예타율</th>
                <th class="meca060_th2">{{this.valtable1_5}}</th>
              </tr>
              <tr>
                <th class="meca060_header_th2">{{$t("excluded_counting")}}</th>
                <th class="meca060_th2">{{this.valtable1_6}}</th>
              </tr>
            </table>
          </div>
          <div class="col px-2 py-0">
            <table class="meca060_table2">
              <tr>
                <th class="meca060_title_th2" colspan="2">{{$t("all_line_operating_rate")}}</th>
              </tr>
              <tr>
                <th class="meca060_header_th2">{{$t("holding_time")}}</th>
                <th class="meca060_th2">{{this.valtable2_1}}</th>
              </tr>
              <tr>
                <th class="meca060_header_th2">{{$t("operation_time")}}</th>
                <th class="meca060_th2">{{this.valtable2_2}}</th>
              </tr>
              <tr>
                <th class="meca060_header_th2">{{$t("operation_rate")}}</th>
                <th class="meca060_th2">{{this.valtable2_3}}</th>
              </tr>
              <tr>
                <th class="meca060_header_th2">{{$t("excluded_counting")}}</th>
                <th class="meca060_th2">{{this.valtable2_4}}</th>
              </tr>
            </table>
          </div>
          <div class="col px-2 py-0">
            <table class="meca060_table2">
              <tr>
                <th class="meca060_title_th2" colspan="2">{{$t("casting_operation_rate")}}</th>
              </tr>
              <tr>
                <th class="meca060_header_th2">{{$t("holding_time")}}</th>
                <th class="meca060_th2">{{this.valtable3_1}}</th>
              </tr>
              <tr>
                <th class="meca060_header_th2">{{$t("operation_time")}}</th>
                <th class="meca060_th2">{{this.valtable3_2}}</th>
              </tr>
              <tr>
                <th class="meca060_header_th2">{{$t("operation_rate")}}</th>
                <th class="meca060_th2">{{this.valtable3_3}}</th>
              </tr>
              <tr>
                <th class="meca060_header_th2">{{$t("excluded_counting")}}</th>
                <th class="meca060_th2">{{this.valtable3_4}}</th>
              </tr>
            </table>
          </div>
          <div class="col px-2 py-0">
            <table class="meca060_table2">
              <tr>
                <th class="meca060_title_th2" colspan="2">{{$t("casting_operation_status")}}</th>
              </tr>
              <tr>
                <th class="meca060_header_th2">{{$t("total_machine")}}</th>
                <th class="meca060_th2">{{this.valtable4_1}}</th>
              </tr>
              <tr>
                <th class="meca060_header_th2">{{$t("power_off")}}</th>
                <th class="meca060_th2">{{this.valtable4_2}}</th>
              </tr>
              <tr>
                <th class="meca060_header_th2">{{$t("non_operation")}}</th>
                <th class="meca060_th2">{{this.valtable4_3}}</th>
              </tr>
              <tr>
                <th class="meca060_header_th2">{{$t("operating")}}</th>
                <th class="meca060_th2">{{this.valtable4_4}}</th>
              </tr>
            </table>
          </div>
          <div class="col px-2 py-0">
            <table class="meca060_table2">
              <tr>
                <th class="meca060_title_th2" colspan="2">{{$t("plan_down_time_detail")}}</th>
              </tr>
              <tr>
                <th class="meca060_header_th2">{{$t("no_order")}}</th>
                <th class="meca060_th2">{{this.valtable5_1}}</th>
              </tr>
              <tr>
                <th class="meca060_header_th2">{{$t("try_out")}}</th>
                <th class="meca060_th2">{{this.valtable5_2}}</th>
              </tr>
              <tr>
                <th class="meca060_header_th2">{{$t("shortage")}}</th>
                <th class="meca060_th2">{{this.valtable5_3}}</th>
              </tr>
              <tr>
                <th class="meca060_header_th2">{{$t("other")}}</th>
                <th class="meca060_th2">{{this.valtable5_4}}</th>
              </tr>
              <tr>
                <th class="meca060_header_th2">{{$t("mold_cleaning")}}</th>
                <th class="meca060_th2">{{this.valtable5_5}}</th>
              </tr>
            </table>
          </div>
        </div>
      </v-col>
    </v-row>
  </v-container>
</BaseWrapper>
</template>

<script>
import moment from "moment";
import "firebase/database";
export default {
  layout: "default",
  middleware: "user",
  components: {
    DigitalClock: () => import("@/components/part/me/ca/DigitalClock"),
  },

  data: () => ({
    isMaximized: false,
    status: ["", "power_off", "non_operating", "operating", "preheating", "planned_downtime", "try_out"],
    dataList: [],
    dataListMYSQL: [],
    dataListORACLE: [],
    countTotal: 0,
    count1: 0,
    count3: 0,
    count4: 0,
    count2: 0,
    count5: 0,
    count6: 0,
    color1: "#a6a6a6",
    color2: "#ff6060",
    color3: "#329ef4",
    color4: "#fb9514",
    color5: "#5ab55e",
    color6: "#5ab55e",
    interval: null,

    valtable1_1: "-",
    valtable1_2: "-",
    valtable1_3: "-",
    valtable1_4: "-",
    valtable1_5: "-",
    valtable1_6: "-",

    valtable2_1: "-",
    valtable2_2: "-",
    valtable2_3: "-",
    valtable2_4: "-",
    valtable2_5: "-",
    valtable2_6: "-",

    valtable3_1: "-",
    valtable3_2: "-",
    valtable3_3: "-",
    valtable3_4: "-",
    valtable3_5: "-",
    valtable3_6: "-",

    valtable4_1: "-",
    valtable4_2: "-",
    valtable4_3: "-",
    valtable4_4: "-",
    valtable4_5: "-",
    valtable4_6: "-",

    valtable5_1: "-",
    valtable5_2: "-",
    valtable5_3: "-",
    valtable5_4: "-",
    valtable5_5: "-",
    valtable5_6: "-",

    machine_power_off: require('@/assets/images/img_meca060/machine_power_off.png'),
    machine_none: require('@/assets/images/img_meca060/machine_none.png'),
    machine_operating: require('@/assets/images/img_meca060/machine_operating.gif'),
    machine_heating: require('@/assets/images/img_meca060/machine_heating.png'),
    machine_planned_downtime: require('@/assets/images/img_meca060/machine_planned_downtime.png'),
    machine_try_out: require('@/assets/images/img_meca060/machine_try_out.png'),
  }),

  async created() {
    await this.onLoad();
  },

  beforeDestroy() {
    clearInterval(this.interval)
  },

  computed: {
    user() {
      return this.$store.getters["auth/user"];
    },
    activeForm2() {
      return this.$store.getters["auth/activeForm2"];
    },
  },

  watch: {
    activeForm2(val) {
      if(val !== this.activeForm) return;
      setTimeout(() => {
        this.getData();
      }, 500);
    },
  },

  methods: {
    maximizeScreen() {
      this.isMaximized = !this.isMaximized;
      if (this.isMaximized) {
        this.$nuxt.$emit('changeLayout', 'monitoring')
      } else {
        this.$nuxt.$emit('changeLayout', 'default')
      }
    },

    async onLoad() {
      this.getData();
      let that = this;
      this.interval = setInterval(function () {
        that.getData();
      }, 1000 * 60); // 1 minute
    },

    async getData() {
      if(this.activeForm2 !== this.activeForm) return;

      this.dataListORACLE = await this._dsoCall({type: "list", selpro: "LG_SEL_MECA060_01_NOCACHE", para: ["", new Date().toISOString().slice(0, 10).replace(/-/g, "")]}, "select", "N");
      this.dataListMYSQL = await this._callProcedure("mes_sel_meca060_nocache", [new Date().toISOString().slice(0, 10).replace(/-/g, "")], "Y");

      this.dataList = [];
      this.dataListORACLE.forEach(dataORACLE => {
        // seq----status--------------code
        // 1	    operating           3
        // 4	    preheating          4
        // 2	    try_out             6
        // 3	    planned_downtime    5
        // 5	    non_operating       2
        // 6	    power_off           1
        
        var dataMYSQL = this.dataListMYSQL.filter(data => data.num_code == dataORACLE.NUM_CODE)[0] ?? {status_code: 1};

        let minutesCheck = 10;
        let dateNow = moment(new Date()).format("YYYYMMDDHHmm");
        let dateCheck = moment(moment(dataMYSQL.last_connected, "YYYY-MM-DD HH:mm:ss").toDate()).add(minutesCheck, "minutes").format("YYYYMMDDHHmm");

        console.log(dataORACLE.LINE_ID);
        console.log(dateCheck);
        console.log(dateNow);
        console.log(dateCheck > dateNow);

        var obj_status_code;

        if(dateCheck > dateNow && (dataMYSQL.status_code == 3 || dataMYSQL.status_code == 4)){
          obj_status_code = dataMYSQL.status_code;
        }
        else if (dataORACLE.TRY_OUT_YN == "Y"){
          obj_status_code = 6;
        }
        else if (dataORACLE.PLANNED_DOWNTIME_YN == "Y"){
          obj_status_code = 5;
        }
        else if(dateCheck > dateNow && dataMYSQL.status_code == 2){
          obj_status_code = dataMYSQL.status_code;
        }
        else{
          obj_status_code = 1;
        }

        var show_info = (obj_status_code == 3 || obj_status_code == 4);

        var data = {
          STATUS_CODE: obj_status_code,
          CODE: dataORACLE.LINE_ID,
          STATUS: this.$t(this.status[obj_status_code]),
          MOLD_CODE: show_info ? dataORACLE.MOLD_CODE : null,
          ITEM_CODE: show_info ? dataORACLE.ITEM_CODE : null,
          ITEM_NAME: show_info ? dataORACLE.ITEM_NAME : null,
          WI_QTY: show_info ? (dataORACLE.WI_QTY ? new Intl.NumberFormat().format(dataORACLE.WI_QTY) : null) : null,
          CAVITY: show_info ? dataORACLE.CAVITY : null,
          RESULT_QTY: show_info ? dataORACLE.RESULT_QTY : null,
          ACCUM_RESULT: show_info ? dataORACLE.ACCUM_RESULT : null,
          PROD_RESULT_RATE: show_info ? dataORACLE.PROD_RESULT_RATE : null,
          OPERATION_RATE: show_info ? dataORACLE.OPERATION_RATE : null,
          MACHINE_RUN_RATE: show_info ? dataORACLE.MACHINE_RUN_RATE : null,
          MATERIAL: show_info ? dataORACLE.MATERIAL : null,
          PLANNED_DOWNTIME_CODE: dataORACLE.PLANNED_DOWNTIME_CODE,
        }
        this.dataList.push(data);
      });

      this.countTotal = this.dataList.length;
      this.count1 = this.dataList.filter(data => data.STATUS_CODE == 1).length;
      this.count2 = this.dataList.filter(data => data.STATUS_CODE == 2).length;
      this.count3 = this.dataList.filter(data => data.STATUS_CODE == 3).length;
      this.count4 = this.dataList.filter(data => data.STATUS_CODE == 4).length;
      this.count5 = this.dataList.filter(data => data.STATUS_CODE == 5).length;
      this.count6 = this.dataList.filter(data => data.STATUS_CODE == 6).length;

      var valtable1_1 = 0, valtable1_2 = 0, valtable1_3 = 0, valtable1_4 = 0, valtable1_5 = 0, valtable1_6 = 0,
          valtable2_1 = 0, valtable2_2 = 0, valtable2_3 = 0, valtable2_4 = 0, valtable2_5 = 0, valtable2_6 = 0,
          valtable3_1 = 0, valtable3_2 = 0, valtable3_3 = 0, valtable3_4 = 0, valtable3_5 = 0, valtable3_6 = 0,
          valtable4_1 = 0, valtable4_2 = 0, valtable4_3 = 0, valtable4_4 = 0, valtable4_5 = 0, valtable4_6 = 0,
          valtable5_1 = 0, valtable5_2 = 0, valtable5_3 = 0, valtable5_4 = 0, valtable5_5 = 0, valtable5_6 = 0;


      this.dataList.forEach(data => {
        valtable1_1 += Number(data.WI_QTY ? data.WI_QTY.replace(/,/g, '') : 0);
        valtable1_2 += Number(data.ACCUM_RESULT ? data.ACCUM_RESULT.replace(/,/g, '') : 0);

        valtable4_1 ++;
        valtable4_2 += data.STATUS_CODE == 1 ? 1 : 0;
        valtable4_3 += (data.STATUS_CODE != 1 && data.STATUS_CODE != 3) ? 1 : 0;
        valtable4_4 += data.STATUS_CODE == 3 ? 1 : 0;

        // PD-01	HOLIDAY-휴일	Ngày lễ
        // PD-02	NO ORDER-오더부족	Không có lệnh
        // PD-03	MEAL/BREAKS-식사/휴식	Nghỉ ăn/giải lao
        // PD-04	TRAINING/MEETING-교육/회의	Đào tạo/họp
        // PD-06	MAINTENANCE-예방보전	Bảo dưỡng

        valtable5_1 += (data.PLANNED_DOWNTIME_CODE == "PD-02") && data.STATUS_CODE == 5 ? 1 : 0;
        valtable5_2 += data.STATUS_CODE == 6 ? 1 : 0;
        valtable5_4 += ((data.PLANNED_DOWNTIME_CODE == "PD-01" || data.PLANNED_DOWNTIME_CODE == "PD-03" || data.PLANNED_DOWNTIME_CODE == "PD-04")) && data.STATUS_CODE == 5 ? 1 : 0;
        valtable5_5 += (data.PLANNED_DOWNTIME_CODE == "PD-06") && data.STATUS_CODE == 5 ? 1 : 0;
      });

      let machineStatusData = await this.getMachineStatusData();

      let holding_time = 0;
      let operation_time = 0;

      machineStatusData.forEach(data => {
        holding_time += data.POWER_OFF + data.NON_OPERATING + data.PLANNED_DOWNTIME;
        operation_time += data.OPERATING + data.PREHEATING;
      });

      valtable2_1 = (holding_time + ((holding_time + operation_time) / this.dataListMYSQL.length * (this.dataListORACLE.length - this.dataListMYSQL.length))) / 60;
      valtable2_2 = (operation_time) / 60;
      valtable2_3 = valtable2_2 * 100 / (valtable2_1 + valtable2_2);

      valtable3_1 = (holding_time) / 60;
      valtable3_2 = (operation_time) / 60;
      valtable3_3 = valtable3_2 * 100 / (valtable3_1 + valtable3_2);

      this.valtable1_1 = Intl.NumberFormat().format(valtable1_1);
      this.valtable1_2 = Intl.NumberFormat().format(valtable1_2);
      this.valtable1_3 = (valtable1_2 * 100 / valtable1_1).toFixed(2) + "%";

      this.valtable2_1 = (valtable2_1).toFixed(2) + " " + this.$t("hrs");
      this.valtable2_2 = (valtable2_2).toFixed(2) + " " + this.$t("hrs");
      this.valtable2_3 = (valtable2_3).toFixed(2) + "%";

      this.valtable3_1 = (valtable3_1).toFixed(2) + " " + this.$t("hrs");
      this.valtable3_2 = (valtable3_2).toFixed(2) + " " + this.$t("hrs");
      this.valtable3_3 = (valtable3_3).toFixed(2) + "%";

      this.valtable4_1 = valtable4_1;
      this.valtable4_2 = valtable4_2;
      this.valtable4_3 = valtable4_3;
      this.valtable4_4 = valtable4_4;

      this.valtable5_1 = valtable5_1;
      this.valtable5_2 = valtable5_2;
      this.valtable5_4 = valtable5_4;
      this.valtable5_5 = valtable5_5;
    },

    setColorBorder(value) {
      switch (value) {
        case 1:
					return 'meca060_border_color1';
        case 2:
					return 'meca060_border_color2';
				case 3:
					return 'meca060_border_color3';
				case 4:
					return 'meca060_border_color4';
				case 5:
					return 'meca060_border_color5';
				case 6:
					return 'meca060_border_color6';
      }
    },

    setColorHeader(value) {
      switch (value) {
        case 1:
					return 'meca060_tr_color1';
        case 2:
					return 'meca060_tr_color2';
				case 3:
					return 'meca060_tr_color3';
				case 4:
					return 'meca060_tr_color4';
				case 5:
					return 'meca060_tr_color5';
				case 6:
					return 'meca060_tr_color6';
      }
    },

    setImage(value) {
      switch (value) {
        case 1:
					return this.machine_power_off;
        case 2:
					return this.machine_none;
				case 3:
					return this.machine_operating;
				case 4:
          return this.machine_heating;
				case 5:
					return this.machine_planned_downtime;
				case 6:
					return this.machine_try_out;
      }
    },
    
    async getMachineStatusData() {
      let data = await this._callProcedure("mes_sel_meca030_v2", [moment(new Date().value).format("YYYYMMDD")], "Y");
      data = _.groupBy(data, "machine_id");
      
      let data2 = await this._callProcedure("mes_sel_meca030_v3", [moment(moment(new Date().value).format("YYYYMMDD")).add(1, "days").format("YYYYMMDD")], "Y");
      data2 = _.groupBy(data2, "machine_id");

      return this.setData(data, data2);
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

      newDatas.forEach((e, i) => {
        // newDatas[i]["machine_id"] = e[0][0]["mc"];
        if (e.length < 16) {
          for (let j = e.length; j < 16; j++) {
            newDatas[i].push([{ type: "blank", time: 60 }]);
          }
        }
      });
      
      newDatas2.forEach((e, i) => {
        newDatas2[i].forEach((_e, j) => {
          newDatas2[i][j] = this.minCalculation(newDatas2[i][j]);
        });
      });

      for (let i = 0; i < newDatas.length; i++) {
        const e = newDatas[i];
        let property = this.calculateDataPercent(e);
        e.OPERATING = property.OPERATING;
        e.PLANNED_DOWNTIME = property.PLANNED_DOWNTIME;
        e.NON_OPERATING = property.NON_OPERATING;
        e.POWER_OFF = property.POWER_OFF;
        e.PREHEATING = property.PREHEATING;
        e.OPERATING_PER = this._formatNumber(property.OPERATING_PER, 1) + " %";
        e.NON_OPERATING_PER =
          this._formatNumber(property.NON_OPERATING_PER, 1) + " %";

      }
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
      result.OPERATING_PER =
        ((result.OPERATING + result.PREHEATING) /
          (result.OPERATING +
            result.PREHEATING +
            result.PLANNED_DOWNTIME +
            result.NON_OPERATING)) *
        100;
      result.NON_OPERATING_PER =
        ((result.NON_OPERATING + result.PLANNED_DOWNTIME) /
          (result.OPERATING +
            result.PREHEATING +
            result.PLANNED_DOWNTIME +
            result.NON_OPERATING)) *
        100;

      return result;
    },
    calculateArray(data) {
      //////////////////////////////////////
      let newData = [];
      for (const key in data) {
        if (Object.hasOwnProperty.call(data, key)) {
          const e = data[key];

          newData.push({ mc: key, data: e });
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

      let datas = this.reArrOrderFunction(newData2, "machine_id");
      for (let i = 0; i < datas.length; i++) {
        datas[i] = this.reArrOrderFunction(datas[i], "hh");
      }

      return datas;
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
            temp.push({ start: 0, end: i });
          } else {
            temp.push({ start: start, end: i });
          }
          start = i + 1;
          end = i + 1;
        } else {
          if (i == array.length - 2) {
            temp.push({ start: end, end: array.length - 1 });
          }
        }
      }
      temp.forEach((e, i) => {
        result.push({
          mc: mc,
          hour: array[0].hh,
          type: array[e.start].type,
          time:
            array[e.end].min - array[e.start].min == 0
              ? 1
              : array[e.end].min - array[e.start].min + 1,
          start: e.start,
          end: e.end,
        });
      });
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
  },
};
</script>

<style>
.meca060_title_color_border{
  border: 1px solid #dddddd;
}

.meca060_table {
  font-family: arial, sans-serif;
  border-collapse: collapse;
  width: 100%;
  font-size: 10px;
}

.meca060_table2 {
  border: 1px solid #a6a6a6;
  font-family: arial, sans-serif;
  border-collapse: collapse;
  width: 100%;
}

.meca060_th {
  border: 1px solid #dddddd;
  text-align: center;
  height: 20px;
}

.meca060_th2 {
  border: 1px solid #a6a6a6;
  padding: 0px 5px;
  height: 30px;
  width: 70%;
  text-align: right;
}

.meca060_th_title {
  border: 1px solid #ffffff;
  background-color: #dddddd;
}

.meca060_title_th2 {
  background-color: #a6a6a6;
  border: 1px solid #a6a6a6;
  padding: 0px 5px;
  height: 30px;
  color: #ffffff;
  text-align: center;
}

.meca060_header_th2 {
  background-color: #dddddd;
  border: 1px solid #a6a6a6;
  padding: 0px 5px;
  height: 30px;
  width: 70%;
  text-align: left;
}

.meca060_border_color1 {
  border: 1px solid #a6a6a6;
}

.meca060_border_color2 {
  border: 1px solid #ff6060;
}

.meca060_border_color3 {
  border: 1px solid #329ef4;
}

.meca060_border_color4 {
  border: 1px solid #fb9514;
}

.meca060_border_color5 {
  border: 1px solid #5ab55e;
}

.meca060_border_color6 {
  border: 1px solid #a438b6;
}

.meca060_tr_color1 {
  background-color: #a6a6a6;
}

.meca060_tr_color2 {
  background-color: #ff6060;
}

.meca060_tr_color3 {
  background-color: #329ef4;
}

.meca060_tr_color4 {
  background-color: #fb9514;
}

.meca060_tr_color5 {
  background-color: #5ab55e;
}

.meca060_tr_color6 {
  background-color: #a438b6;
}
</style>