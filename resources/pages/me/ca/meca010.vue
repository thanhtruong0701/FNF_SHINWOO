<template>
<v-container fluid class="px-0 pt-0" v-resize="onResize">
  <v-row align="center" class="px-2">
    <v-col cols="1">
      <BaseSelect :label="$t('machine')" v-model="selectedMachine" :lstData="machineList" item-text="name" item-value="id" />
    </v-col>
    <v-col cols="3">
      <v-row class="d-flex align-center justify-center">
        <v-col cols="6">
          <DxDateBox dense type="datetime" display-format="MM/dd/yyyy HH:mm" v-model="date_from" :label="$t('from')" :placeholder="$t('from')" :hint="$t('from')" @valueChanged="changedFromDate" class="pr-2" />
        </v-col>
        <v-col cols="6">
          <DxDateBox dense type="datetime" display-format="MM/dd/yyyy HH:mm" v-model="date_to" :label="$t('to')" :placeholder="$t('to')" :hint="$t('to')" @valueChanged="changedToDate" class="pr-2" />
        </v-col>
      </v-row>

      <!-- <BaseDatePicker default :label="$t('from')" v-model="from_date" /> -->
    </v-col>

    <v-col cols="1">
      <div class="d-flex">
        <BaseButton icon_type="search" :btn_text="$t('search')" :disabled="isProcessing" @onclick="onSearch" />
      </div>
    </v-col>
    <v-col cols="6" class="pr-3">
      <v-container fluid class="pa-0">
        <v-row dense align="stretch">
          <v-col>
            <v-btn block dark depressed color="#a6a6a6" large>
              <span class="font-weight-bold">{{$t("power_off")}}</span>
              <v-spacer></v-spacer>
              <span class="font-weight-bold text-h6">{{power_off + "/" + countTotal}}</span>
            </v-btn>
          </v-col>
          <v-col>
            <v-btn block dark depressed color="#ff6060" large>
              <span class="font-weight-bold">{{$t("non_operating")}}</span>
              <v-spacer></v-spacer>
              <span class="font-weight-bold text-h6">{{non_operating + "/" + countTotal}}</span>
            </v-btn>
          </v-col>
          <v-col>
            <v-btn block dark depressed color="#329ef4" large>
              <span class="font-weight-bold">{{$t("operating")}}</span>
              <v-spacer></v-spacer>
              <span class="font-weight-bold text-h6">{{operating + "/" + countTotal}}</span>
            </v-btn>
          </v-col>
          <v-col>
            <v-btn block dark depressed color="#fb9514" large>
              <span class="font-weight-bold">{{$t("preheating")}}</span>
              <v-spacer></v-spacer>
              <span class="font-weight-bold text-h6">{{pre_heating + "/" + countTotal}}</span>
            </v-btn>
          </v-col>

        </v-row>
      </v-container>
    </v-col>

    <!-- <v-col cols="6">
        <v-row class="d-flex align-center justify-center">
                <v-col lg="3" class="d-flex align-end flex-column">
          <v-chip style="border: 1px solid black" outlined>
            <v-row> 
             <v-col><p style="color: black">Operating</p></v-col> 
              <v-col    ><div   class="operating"   style="        height: 20px;        width: 20px;         border: 0.5px solid black;      "    ></div  ></v-col>
              </v-row>
          </v-chip>
         </v-col>
          <v-col lg="3" class="d-flex align-end flex-column">
            <v-chip style="border: 1px solid black" outlined>
              <v-row>  <v-col><p style="color: black">Non-Operating</p></v-col> 
               <v-col    ><div   class="non_operating"   style="        height: 20px;        width: 20px;        border: 0.5px solid black;      "    ></div  ></v-col>
               </v-row>
            </v-chip>
          </v-col>
            <v-col lg="3" class="d-flex align-end flex-column">
          <v-chip style="border: 1px solid black" outlined>
            <v-row> 
             <v-col><p style="color: black">Pre-Heating</p></v-col> 
              <v-col    ><div   class="pre_heating"   style="        height: 20px;        width: 20px;         border: 0.5px solid black;      "    ></div  ></v-col>
              </v-row>
          </v-chip>
         </v-col>
          <v-col lg="3" class="d-flex align-end flex-column">
            <v-chip style="border: 1px solid black" outlined>
              <v-row>  <v-col><p style="color: black">Power-Off</p></v-col> 
               <v-col    ><div   class="power_off"   style="        height: 20px;        width: 20px;        border: 0.5px solid black;      "    ></div  ></v-col>
               </v-row>
            </v-chip>
          </v-col>

        </v-row>
      </v-col> -->
    <v-col lg="1">
      <v-btn color="primary6" icon @click="maximizeScreen">
        <v-icon>{{!isMaximized ? "mdi-window-maximize" : "mdi-window-restore"}}</v-icon>
      </v-btn>
    </v-col>
  </v-row>

  <BaseTabs @changed="tabChanged">
    <BaseTab :name="$t('status')" tabname="status">
      <v-row align="center" no-gutters class="pt-2">
        <BaseGridView ref="grdMachineStatus" :editable="true" :selectionmode="'singlerow'" :headertype="1" :height="limitHeight" :header="machineStatusHeader" sel_procedure="mes_sel_meca010_status_nocache" :filter_paras="[selectedMachine]"></BaseGridView>
      </v-row>
    </BaseTab>
    <BaseTab :name="$t('Casting')" tabname="casting">
      <v-row align="center" no-gutters class="pt-2">
        <BaseGridView ref="grdCasting" :editable="true" :selectionmode="'singlerow'" :headertype="1" :height="limitHeight" :showaggregates="true" :showstatusbar="true" :statusbarheight="120" :header="castingHeader" sel_procedure="mes_sel_meca010_casting_toyo" :filter_paras="[from_date, to_date, selectedMachine]"></BaseGridView>
      </v-row>
    </BaseTab>
    <BaseTab :name="$t('mold_sleeve')" tabname="tk4">
      <v-row align="center" class="px-2"> </v-row>
      <v-row align="center" no-gutters class="pt-2">
        <v-col cols="12">
          <BaseGridView ref="grdTK4" :selectionmode="'singlerow'" :headertype="1" :editable="true" :height="limitHeight" :statusbarheight="120" :showaggregates="true" :showstatusbar="true" :header="tk4Header" sel_procedure="mes_sel_meca010_tk4" :filter_paras="[from_date, to_date, selectedMachine]"></BaseGridView>
        </v-col>
      </v-row>
    </BaseTab>
    <BaseTab :name="$t('furnace')" tabname="nx">
      <v-row align="center" class="px-2"> </v-row>
      <v-row align="center" no-gutters class="pt-2">
        <v-col cols="12">
          <BaseGridView ref="grdNX" :selectionmode="'singlerow'" :headertype="1" :editable="true" :multiselect="true" :statusbarheight="120" :showaggregates="true" :showstatusbar="true" :height="limitHeight" :header="nxHeader" sel_procedure="mes_sel_meca010_nx" :filter_paras="[from_date, to_date, selectedMachine]"></BaseGridView>
        </v-col>
      </v-row>
    </BaseTab>
  </BaseTabs>
</v-container>
</template>

<script>
import moment from "moment";
export default {
  layout: "default",
  middleware: "user",
  data: () => ({
    selectedMachine: "",
    machineList: [],
    from_date: "",
    to_date: "",
    castingHeader: [],
    tk4Header: [],
    nxHeader: [],
    machineStatusHeader: [],
    selectedTab: null,
    isMaximized: false,
    date_from: new Date(
      new Date().getFullYear(),
      new Date().getMonth(),
      new Date().getDate(),
      0,
      0,
      0
    ),
    date_to: new Date(),
    interval: null,
    operating: 0,
    non_operating: 0,
    power_off: 0,
    pre_heating: 0,
    countTotal: 0,

  }),
  watch: {
    selectedMachine(val) {
      this.onSearch();
    }
  },
  computed: {
    user: function () {
      return this.$store.getters["auth/user"];
    },
    limitHeight() {
      return this.windowHeight - 200;
    },
    activeForm2() {
      return this.$store.getters["auth/activeForm2"];
    }
  },

  created() {
    this.createHeader();
    this.getMachine();
    this.changedFromDate(this.date_from);
    this.changedToDate(this.date_to);
  },

  beforeDestroy() {
    clearInterval(this.interval)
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
    cellClassName(row, columnfield, value, rowdata) {
      if (rowdata.status === "OPERATING") {
        return "operating";
      } else if (rowdata.status == "POWER_OFF") {
        return "power_off";
      } else if (rowdata.status == "PREHEATING") {
        return "pre_heating";
      } else {
        return "non_operating";
      }
    },
    tabChanged(val) {
      this.selectedTab = val.tab.$attrs.tabname;
      this.onSearch();
    },
    async getMachine() {
      this.machineList = await this._callProcedure("mes_sel_mes_machine", [""]);
    },
    changedFromDate(obj) {
      let date_from = "";
      if (obj.value == undefined) {
        date_from = moment(obj).format("YYYYMMDDHHmmss");
      } else {
        date_from = moment(obj.value).format("YYYYMMDDHHmmss");
      }

      this.from_date = date_from;
    },
    changedToDate(obj) {
      let date_to = "";
      if (obj.value == undefined) {
        date_to = moment(obj).format("YYYYMMDDHHmmss");
      } else {
        date_to = moment(obj.value).format("YYYYMMDDHHmmss");
      }
      this.to_date = date_to;
    },
    async onSearch() {
      try {
        if (this.selectedTab == "casting") {
          this.$refs.grdCasting.loadData();
        } else if (this.selectedTab == "tk4") {
          this.$refs.grdTK4.loadData();
        } else if (this.selectedTab == "nx") {
          this.$refs.grdNX.loadData();
        } else if (this.selectedTab == "status") {
          console.log("onSearch - selectedTab:", this.selectedTab);
          
          await this.$refs.grdMachineStatus.loadData();
          /* setTimeout(() => {
          }, 500);
          console.log(this.$refs.grdMachineStatus.getDataSource()) */
          this.loadLabelCounts();
          setTimeout(() => {
            this.setInterVal();  
          });
          
        }
      } catch (error) {
        console.log("onSearch-catch exception:", error.message);
      }
    },
    setInterVal() {
      console.log("runs setInterVal!");
      try {
        clearInterval(this.interval);
        let that = this;
        this.interval = setInterval(function () {
          if (that.activeForm2 !== that.activeForm) return;
          that.loadGrdMachineStatusData()
          that.loadLabelCounts()
        }, 1000 * 60); //1 minute
      } catch (error) {
        console.log("setInterVal-catch exception:", error.message);
      }
    },
    loadGrdMachineStatusData() {
      try {
        if(this.$refs.grdMachineStatus) {
          this.$refs.grdMachineStatus.loadData();
        } else {
          console.log("this.$refs.grdMachineStatus is null", this.$refs.grdMachineStatus);
        }
      } catch (error) {
        console.log("loadGrdMachineStatusData-catch exception:", error.message)
      }
    },
    async loadLabelCounts() {
      let gridData = this.$refs.grdMachineStatus.getDataSource()
      this.operating = 0
      this.non_operating = 0
      this.power_off = 0
      this.pre_heating = 0
      this.countTotal = 0

      // console.log(gridData)

      gridData.forEach(e => {
        this.countTotal++
        switch (e.status) {
          case "OPERATING":
            this.operating++

            break;
          case "NON-OPERATING":
            this.non_operating++
            break;
          case "POWER_OFF":
            this.power_off++
            break;
          case "PREHEATING":
            this.pre_heating++
            break;
        }
      });

    },
    async createHeader() {
      this.machineStatusHeader = [{
          title: "machine_id",
          field: "code",
          width: 100,
          cellclassname: this.cellClassName,
        },
        {
          title: "machine_name",
          field: "name",
          width: 130,
          cellclassname: this.cellClassName,
        },
        {
          title: "status",
          field: "status",
          width: 150,
          cellclassname: this.cellClassName,
        },
        {
          title: "last_connected",
          field: "last_connected",
          width: 160,
          cellclassname: this.cellClassName,
        },
        {
          title: "ip_address",
          field: "ip_address",
          width: 100,
          cellclassname: this.cellClassName,
        },
        {
          title: "port",
          field: "port",
          width: 70,
          cellclassname: this.cellClassName,
        },
        {
          title: "last_received_data",
          field: "last_received_data",
          width: 500,
          cellclassname: this.cellClassName,
        },
      ];

      this.castingHeader = [{
          title: "date_input",
          field: "date_input",
          width: 200,
          alignment: "center",
        },
        {
          title: "cycle_shot",
          field: "cycle_shot"
        },
        {
          title: "v_1st",
          field: "v_1st",
          format: "###,###,###.###",
          summaryType: "max,min,range,avg,stdev,r/x,3/x",
        },
        {
          title: "v_2nd",
          field: "v_2nd",
          format: "###,###,###.###",
          summaryType: "max,min,range,avg,stdev,r/x,3/x",
        },
        {
          title: "v_3rd",
          field: "v_3rd",
          format: "###,###,###.###",
          summaryType: "max,min,range,avg,stdev,r/x,3/x",
        },
        {
          title: "high_speed_shot",
          field: "high_speed_shot",
          format: "###,###,###.###",
          summaryType: "max,min,range,avg,stdev,r/x,3/x",
        },
        {
          title: "max_shot_speed",
          field: "max_shot_speed",
          format: "###,###,###.###",
          summaryType: "max,min,range,avg,stdev,r/x,3/x",
        },
        {
          title: "cylinder_press",
          field: "cylinder_press",
          format: "###,###,###.###",
          summaryType: "max,min,range,avg,stdev,r/x,3/x",
        },
        {
          title: "cast_press",
          field: "cast_press",
          format: "###,###,###.###",
          summaryType: "max,min,range,avg,stdev,r/x,3/x",
        },
        {
          title: "biscuit_thickness",
          field: "biscuit_thickness",
          format: "###,###,###.###",
          summaryType: "max,min,range,avg,stdev,r/x,3/x",
        },
        {
          title: "lock_g",
          field: "lock_g",
          format: "###,###,###.###",
          summaryType: "max,min,range,avg,stdev,r/x,3/x",
        },
        {
          title: "low_speed_time",
          field: "low_speed_time",
          format: "###,###,###.###",
          summaryType: "max,min,range,avg,stdev,r/x,3/x",
        },
        {
          title: "high_speed_shot_time",
          field: "high_speed_shot_time",
          format: "###,###,###.###",
          summaryType: "max,min,range,avg,stdev,r/x,3/x",
        },
        {
          title: "h_speed_rise_up",
          field: "h_speed_rise_up",
          format: "###,###,###.###",
          summaryType: "max,min,range,avg,stdev,r/x,3/x",
        },
        {
          title: "int_s_p_rise_up",
          field: "int_s_p_rise_up",
          format: "###,###,###.###",
          summaryType: "max,min,range,avg,stdev,r/x,3/x",
        },
        {
          title: "cycle_time",
          field: "cycle_time",
          format: "###,###,###.###",
          summaryType: "max,min,range,avg,stdev,r/x,3/x",
        },
        {
          title: "low_speed_stroke",
          field: "low_speed_stroke",
          format: "###,###,###.###",
          summaryType: "max,min,range,avg,stdev,r/x,3/x",
        },
        {
          title: "high_speed_stroke",
          field: "high_speed_stroke",
          format: "###,###,###.###",
          summaryType: "max,min,range,avg,stdev,r/x,3/x",
        },
        {
          title: "total_stroke",
          field: "total_stroke",
          format: "###,###,###.###",
          summaryType: "max,min,range,avg,stdev,r/x,3/x",
        },
        {
          title: "low_speed_shot",
          field: "low_speed_shot",
          format: "###,###,###.###",
          summaryType: "max,min,range,avg,stdev,r/x,3/x",
        },
        {
          title: "melting",
          field: "melting",
          format: "###,###,###.###",
          summaryType: "max,min,range,avg,stdev,r/x,3/x",
        },
        {
          title: "holding",
          field: "holding",
          format: "###,###,###.###",
          summaryType: "max,min,range,avg,stdev,r/x,3/x",
        },
        {
          title: "sleeve",
          field: "sleeve",
          format: "###,###,###.###",
          summaryType: "max,min,range,avg,stdev,r/x,3/x",
        },
        {
          title: "v_reject",
          field: "v_reject"
        },
        {
          title: "v_start",
          field: "v_start"
        },
      ];
      this.tk4Header = [{
          field: "INDEX",
          width: 80,
          title: this.$t("STT"),
          alignment: "right",
          type: "number",
        },
        {
          title: "set_temp",
          field: "temperature_s",
          width: 150,
          format: "###,###,###.###",
          summaryType: "max,min,range,avg,stdev,r/x,3/x",
        },
        {
          title: "present_temp",
          field: "temperature_p",
          width: 150,
          format: "###,###,###.###",
          summaryType: "max,min,range,avg,stdev,r/x,3/x",
        },
        {
          title: "crt_dt",
          field: "crt_dt",
          width: 250
        },
      ];
      this.nxHeader = [{
          field: "INDEX",
          width: 80,
          title: this.$t("STT"),
          alignment: "right",
          type: "number",
        },
        {
          title: this.$t("set_temp1"),
          field: "set_temp1",
          width: 150,
          format: "###,###,###.###",
          summaryType: "max,min,range,avg,stdev,r/x,3/x",
        },
        {
          title: this.$t("present_temp1"),
          field: "present_temp1",
          width: 150,
          format: "###,###,###.###",
          summaryType: "max,min,range,avg,stdev,r/x,3/x",
        },
        {
          title: this.$t("set_temp2"),
          field: "set_temp2",
          width: 150,
          format: "###,###,###.###",
          summaryType: "max,min,range,avg,stdev,r/x,3/x",
        },
        {
          title: this.$t("present_temp2"),
          field: "present_temp2",
          width: 150,
          format: "###,###,###.###",
          summaryType: "max,min,range,avg,stdev,r/x,3/x",
        },
        {
          title: "work_date",
          field: "work_date",
          width: 150
        },
        {
          title: "work_time",
          field: "work_time",
          width: 250
        },
      ];
    },
  },
};
</script>

<style>
.power_off {
  background-color: #a6a6a6;
}

.operating {
  background-color: #329ef4;
}

.non_operating {
  background-color: #ff6060;
}

.pre_heating {
  background-color: #fb9514;
}
</style>
