<template>
  <div>
    <GwGridLayout
      dense
      flat
      containerClass="py-0"
      @callBackHeight="parentLayoutHeight = $event"
    >
      <!-- <BaseTabs @changed="tabChanged">
      <BaseTab :name="$t('leak')" tabname="leak" :eager="true"> -->
      <GwGridLayout
        child
        dense
        flat
        align="start"
        colsPerRow="2"
        containerClass="py-0 px-1"
        percentHeight="100"
        @callBackHeight="childrenLayoutHeight = $event"
      >
        <v-card colspan="4" :height="cardHeight" outlined>
          <GwGridLayout
            child
            dense
            flat
            align="start"
            colsPerRow="2"
            containerClass="py-0 px-1"
            percentHeight="18"
          >
            <BaseSelect
              colspan="4"
              :label="$t('machine')"
              v-model="selectedMachine"
              :lstData="machineList"
              item-text="LINE_NAME"
              item-value="PK"
              @change="onSearch"
            />
            <DxDateBox
              type="date"
              display-format="MM/dd/yyyy"
              v-model="date_from"
              colspan="3"
              :label="$t('from')"
              :placeholder="$t('from')"
              :hint="$t('from')"
              @valueChanged="changedFromDate"
            />
            <DxDateBox
              type="date"
              display-format="MM/dd/yyyy"
              v-model="date_to"
              colspan="3"
              :label="$t('to')"
              :placeholder="$t('to')"
              :hint="$t('to')"
              @valueChanged="changedToDate"
            />
            <BaseButton
              colspan="2"
              btn_type="icon"
              icon_type="search"
              :disabled="isProcessing"
              @onclick="onSearch"
            />
          </GwGridLayout>
        </v-card>
        <v-card colspan="8" :height="cardHeight" outlined>
          <GwGridLayout
            child
            dense
            flat
            align="start"
            colsPerRow="2"
            containerClass="py-0 px-1 d-flex align-center"
            percentHeight="18"
          >
            <GwFlexBox colspan="12" class="d-flex justify-end align-center">
              <BaseButton
                icon_type="add"
                @onclick="onClick('add')"
                :disabled="isProcessing"
              />
              <BaseButton
                icon_type="save"
                @onclick="onClick('save')"
                :disabled="isProcessing"
              />
              <BaseButton
                icon_type="delete"
                @onclick="onClick('delete')"
                :disabled="isProcessing"
              />
            </GwFlexBox>
            <BaseInput
              :outlined="true"
              colspan="2"
              :clearable="false"
              :label="$t('line')"
              v-model="lineName"
              disabled
            ></BaseInput>
            <BaseSelect
              :label="$t('none_working_type')"
              colspan="2"
              v-model="selectedPlan"
              :lstData="planList"
              item-text="NONE_WORK_TYPE_NAME"
              item-value="PK"
            />
            <DxDateBox
              dense
              colspan="3"
              type="datetime"
              display-format="MM/dd/yyyy HH:mm"
              v-model="date_from2"
              :label="$t('date_from')"
              :placeholder="$t('date_from')"
              :hint="$t('date_from')"
              @valueChanged="changedFromDate2"
            />
            <DxDateBox
              dense
              colspan="3"
              type="datetime"
              display-format="MM/dd/yyyy HH:mm"
              v-model="date_to2"
              :label="$t('date_to')"
              :placeholder="$t('date_to')"
              :hint="$t('date_to')"
              @valueChanged="changedToDate2"
            />
            <BaseInput
              :outlined="true"
              colspan="2"
              :clearable="false"
              :label="$t('total_none_working_time')"
              v-model="noneWorkTime"
              disabled
            ></BaseInput>
            <BaseInput
              :outlined="true"
              colspan="12"
              :clearable="true"
              :label="$t('notes')"
              v-model="notes"
            ></BaseInput>
          </GwGridLayout>
        </v-card>

        <BaseGridView
          ref="planGrid"
          colspan="12"
          :headertype="1"
          :height="gridHeight"
          :header="leakHeaders"
          @cellClick="onCellClick"
          sel_procedure="LG_SEL_PLAN_DOWN_TIME_LST_V2"
          :filter_paras="[fromDate, toDate,selectedMachine, '']"
        />
      </GwGridLayout>
    </GwGridLayout>
  </div>
</template>

<script>
import moment from "moment";
export default {
  layout: "default",
  middleware: "user",

  data: () => ({
    parentLayoutHeight: 0,
    childrenLayoutHeight: 0,
    machineList: [],
    selectedMachine: "",
    selectedPlan: "",
    planList: [],
    linePk: "",
    noneWorkMesPk: "",
    dt_from: "",
    dt_to: "",
    notes: "",

    lineName: "",
    noneWorkTime: 0,
    date_from2: new Date(
      new Date().getFullYear(),
      new Date().getMonth(),
      new Date().getDate(),
      0,
      0,
      0
    ),
    date_to2: new Date(),

    date_from: new Date(
      new Date().getFullYear(),
      new Date().getMonth(),
      new Date().getDate(),
      0,
      0,
      0
    ),
    date_to: new Date(),
    fromDate: "",
    toDate: "",
  }),

  created() {
    this.getMachine();
    this.changedFromDate(this.date_from);
    this.changedToDate(this.date_to);
    this.changedFromDate2(this.date_from2);
    this.changedToDate2(this.date_to2);
  },
  computed: {
    gridHeight() {
      return this._calculateHeight(this.childrenLayoutHeight, 70);
    },
    cardHeight() {
      return this._calculateHeight(this.childrenLayoutHeight, 20);
    },
    leakHeaders() {
      return [
        {
          title: this.$t("none_work_type_name"),
          dataField: "NONE_WORK_TYPE_NAME",
          width: "20%",
        },
        {
          title: this.$t("line_name"),
          dataField: "LINE_NAME",
          width: "12%",
          alignment: "right",
        },
        {
          title: this.$t("fr_dt"),
          dataField: "FR_DT",
          width: "12%",
          alignment: "right",
        },
        {
          title: this.$t("fr_time"),
          dataField: "FR_TIME",
          width: "12%",
          alignment: "right",
        },
        {
          title: this.$t("to_dt"),
          dataField: "TO_DT",
          width: "12%",
        },
        {
          title: this.$t("to_time"),
          dataField: "TO_TIME",
          width: "12%",
        },
        {
          title: this.$t("none_work_time"),
          dataField: "NONE_WORK_TIME",
          width: "8%",
        },
        {
          title: this.$t("notes"),
          dataField: "NOTES",
          width: "12%",
        },
      ];
    },
  },
  watch: {
    selectedMachine(){
      this.lineName=this.machineList.filter(x=>x.PK==this.selectedMachine)[0].LINE_NAME
      if(this.lineName=="Select All"){
        this.lineName=""
      }
    }
  },
  mounted() {},
  methods: {
    clearControl() {
      this.lineName = "";
      this.notes = "";
    },
    validate() {
      let result = false;
      if (this.lineName == "") {
        this.showNotification("warning", this.$t("please_select_machine"), "");
      }else if(this.selectedPlan == ""){
        this.showNotification("warning", this.$t("please_select_none_working_type"), "");
      } 
      else {
        result = true;
      }
      return result;
    },
    async onClick(action) {
      switch (action) {
        case "add":
           if (this.validate()) {
            await this._callProcedure("LG_UPD_NONE_WORK_MES_V2", [
              "i",
              "newNwk",
              this.selectedPlan,
              this.selectedMachine,
              "",
              "",
              "",
              "",
              "",
              "",
              this.notes,
              this.dt_from.substring(8, 10) +
                ":" +
                this.dt_from.substring(10, 12),
              this.dt_from.substring(0, 8),
              this.dt_to.substring(8, 10) + ":" + this.dt_to.substring(10, 12),
              this.dt_to.substring(0, 8),
              this.noneWorkTime,
              "",
            ]);
          }
          break;
        case "save":
          if (this.validate()) {
            await this._callProcedure("LG_UPD_NONE_WORK_MES_V2", [
              "u",
              this.noneWorkMesPk,
              this.selectedPlan,
              this.linePk,
              "",
              "",
              "",
              "",
              "",
              "",
              this.notes,
              this.dt_from.substring(8, 10) +
                ":" +
                this.dt_from.substring(10, 12),
              this.dt_from.substring(0, 8),
              this.dt_to.substring(8, 10) + ":" + this.dt_to.substring(10, 12),
              this.dt_to.substring(0, 8),
              this.noneWorkTime,
              "",
            ]);
          }

          break;
        case "delete":
          await this._callProcedure("LG_UPD_NONE_WORK_MES_V2", [
            "d",
            this.noneWorkMesPk,
            this.selectedPlan,
            this.linePk,
            "",
            "",
            "",
            "",
            "",
            "",
            this.notes,
            this.dt_from.substring(8, 10) +
              ":" +
              this.dt_from.substring(10, 12),
            this.dt_from.substring(0, 8),
            this.dt_to.substring(8, 10) + ":" + this.dt_to.substring(10, 12),
            this.dt_to.substring(0, 8),
            this.noneWorkTime,
            "",
          ]);

          break;
        default:
          break;
      }
      this.$refs.planGrid.loadData();
    },
    async onSearch() {
      this.$refs.planGrid.loadData();
    },
    async getMachine() {
      this.machineList = await this._callProcedure("lg_sel_casting_machine", [
        "23",
      ]);

      this.machineList.unshift({LINE_NAME: "Select All", PK: ""});

      
      let abc = await this._callProcedure("LG_SEL_GET_PLAN_DOWN_TIME_GRP_V2");
      this.planList = await this._callProcedure(
        "LG_SEL_GET_PLAN_DOWN_TIME_TYPE_V2",
        [abc[0].PK]
      );
      this.planList.unshift({NONE_WORK_TYPE_NAME: "Select Type", PK: ""});

    },
    dateTimeConvert(date, time) {
      let hh = parseInt(time.split(":")[0]);
      let mm = parseInt(time.split(":")[1]);
      return new Date(
        this.parseDate(date).getFullYear(),
        this.parseDate(date).getMonth(),
        this.parseDate(date).getDate(),
        hh,
        mm,
        0
      );
    },
    noneWorkTimeCal() {
      let Difference_In_Time =
        this.date_to2.getTime() - this.date_from2.getTime();
      this.noneWorkTime = this._formatNumber(Difference_In_Time / 3600000, 1);
    },
    parseDate(str) {
      var y = str.substr(0, 4),
        m = str.substr(4, 2) - 1,
        d = str.substr(6, 2);
      var D = new Date(y, m, d);
      return D.getFullYear() == y && D.getMonth() == m && D.getDate() == d
        ? D
        : "invalid date";
    },
    async onCellClick(row) {
      this.selectedPlan = row.data.TLG_PR_NONE_WORK_TYPE_PK;
      this.lineName = row.data.LINE_NAME;
      this.linePk = row.data.LINE_PK;
      this.noneWorkMesPk = row.data.PK;

      this.date_from2 = this.dateTimeConvert(row.data.FR_DT, row.data.FR_TIME);
      this.date_to2 = this.dateTimeConvert(row.data.TO_DT, row.data.TO_TIME);
      this.changedFromDate2(this.date_from2);
      this.changedToDate2(this.date_to2);

      this.noneWorkTimeCal();
      this.notes = row.data.NOTES;

      console.log(row);
    },
    changedFromDate(obj) {
      let date_from = "";
      if (obj.value == undefined) {
        date_from = moment(obj).format("YYYYMMDD");
      } else {
        date_from = moment(obj.value).format("YYYYMMDD");
      }
      this.fromDate = date_from;
    },

    changedToDate(obj) {
      let date_to = "";
      if (obj.value == undefined) {
        date_to = moment(obj).format("YYYYMMDD");
      } else {
        date_to = moment(obj.value).format("YYYYMMDD");
      }
      this.toDate = date_to;
    },
    changedFromDate2(obj) {
      let date_from = "";
      if (obj.value == undefined) {
        date_from = moment(obj).format("YYYYMMDDHHmmss");
        //this.dt_from_formated=moment(obj).format("YY/M/D HH:mm");
      } else {
        date_from = moment(obj.value).format("YYYYMMDDHHmmss");
        // this.dt_from_formated=moment(obj.value).format("YY/M/D HH:mm");
      }
      this.noneWorkTimeCal();
      // console.log(obj)
      // console.log(this.dt_from_formated)

      this.dt_from = date_from;
    },
    changedToDate2(obj) {
      let date_to = "";
      if (obj.value == undefined) {
        date_to = moment(obj).format("YYYYMMDDHHmmss");
        // this.dt_to_formated=moment(obj).format("YY/M/D HH:mm");
      } else {
        date_to = moment(obj.value).format("YYYYMMDDHHmmss");
        // this.dt_to_formated=moment(obj.value).format("YY/M/D HH:mm");
      }
      this.noneWorkTimeCal();
      // console.log(this.dt_to_formated)
      this.dt_to = date_to;
    },
  },
};
</script>
<style>
.rework {
  background-color: #3bb7ff !important;
}

.test {
  background-color: #3bff76 !important;
}
</style>