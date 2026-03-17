<template>
<v-container fluid class="pa-2" v-resize="onResize">
  <v-row dense>
    <v-col offset-md="1" md="2">
      <BaseSelect dense hide-details :label="$t('process')" item-value="PK" item-text="WP_NAME" :lstData="cboProcess" v-model="selProcess" :text_all="$t('all')" ></BaseSelect>
    </v-col>
    <v-col md="2">
      <BaseSelect dense hide-details :label="$t('item')" item-value="PK" item-text="ITEM_CODE" :lstData="cboItem" v-model="selItem" :text_all="$t('all')" ></BaseSelect>
    </v-col>
    <v-col md="2">
      <BaseDatePicker :label="$t('date')" v-model="txtDate" today />
    </v-col>
    <v-col md="1">
      <div class="d-flex justify-center">
        <BaseButton icon_type="search" :btn_text="$t('search')" :disabled="isProcessing" @onclick="onClick01('search')" />
        <!-- <BaseButton icon_type="test" :btn_text="$t('test')" :disabled="isProcessing" @onclick="ontest('search')" /> -->
      </div>
    </v-col>
  </v-row>
  <v-row dense>
    <BaseGridView column-resizing-mode="widget" ref="grdD" :header="headerGrdD" :setting="true" :multiselect="true" :autocheckbox='false' :height="heightGrdD" sel_procedure="LG_SEL_9620110_1_NOCACHE" upd_procedure="LG_UPD_9620110_1" @cellDblClick="onDbClick01" @cellClick="onClick02" :filter_paras="[
        txtDate,selItem,selProcess
      ]" :update_paras="['ITEM_NAME']"
      />
  </v-row>

  <InspectionPOP ref="refInspPOP" :objSend="objSend" @callBackData="refresh01"></InspectionPOP>
</v-container>
</template>

<script>
import moment from "moment";
import InspectionPOP from "@/pages/96/20/9620110_1";

export default {
  layout: "default",
  middleware: "user",
  props: {
    callBackData: {
      type: Array,
      default: () => {
        return []
      },
    },
  },

  components: {
    InspectionPOP
  },

  data: () => ({
    cboProcess:[],
    selProcess:"",
    cboItem:[],
    selItem:"",
    cbb01:[
          { NAME: 'waiting', CODE: 1 }, 
          { NAME: 'pass', CODE: 2 }, 
          { NAME: 'failed', CODE: 3 },
          { NAME: 'skip', CODE: 4 }, 
        ],
    objSend:{},
    txtDate:"",
    currentDate: moment(new Date()).format("YYYYMMDD"),
    headerGrdD: [],
    dialogIsShow: false,
    itemCell: {},
  }),

  async created() {
    this.initHeader();
    this.getDataList()
  },

  watch: {
  },

  mounted() {},

  computed: {
    user() {
      return this.$store.getters["auth/user"];
    },
    heightGrdD() {
      if (this.windowHeight <= 768) {
        return this.windowHeight * 0.38;
      } else {
        return this.windowHeight * 0.8;
      }
    },
  },

  methods: {
    refresh01(data) {
      if (data == 0) {
        this.$refs.grdD.loadData()
      }
    },
    onClick02(cell) {
    },
    onDbClick01(cell) {
      let colCode = cell.column.datafield
      let colName = ""
      let day = true
      let obj = cell.data
      if (obj.WORK_SHIFT == "X * Day Shift") {
        day = true
      } else {
        day = false
      }
      obj.POP = false
      obj.COL_CD = colCode
      obj.INSPECT_DT = this.txtDate
      switch (colCode) {
        case 'ATT01': if(day) colName = "07~08"; else colName = "19~20"; break;
        case 'ATT02': if(day) colName = "08~09"; else colName = "20~21"; break; 
        case 'ATT03': if(day) colName = "09~10"; else colName = "21~22"; break; 
        case 'ATT04': if(day) colName = "10~11"; else colName = "22~23"; break; 
        case 'ATT05': if(day) colName = "11~12"; else colName = "23~00"; break; 
        case 'ATT06': if(day) colName = "12~13"; else colName = "00~01"; break; 
        case 'ATT07': if(day) colName = "13~14"; else colName = "01~02"; break; 
        case 'ATT08': if(day) colName = "14~15"; else colName = "02~03"; break; 
        case 'ATT09': if(day) colName = "15~16"; else colName = "03~04"; break; 
        case 'ATT10': if(day) colName = "16~17"; else colName = "04~05"; break; 
        case 'ATT11': if(day) colName = "17~18"; else colName = "05~06"; break; 
        case 'ATT12': if(day) colName = "18~19"; else colName = "06~07"; break; 
        default:
          break;
      }
      obj.COL_NM = colName; this.objSend = obj; this.$refs.refInspPOP.dialogIsShow=true;
    },
    onClick01(action) {
      switch (action) {
        case "search":
          this.$refs.grdD.loadData();
          break;
      }
    },
    async getDataList() {
      const _dsoInit = {
        type: "list",
        selpro: "LG_SEL_9620130_ITEM_v2",
        para: ["F"],
      };
      const _rtnInitControl = await this._dsoCall(_dsoInit, "select", false);
      this.cboItem = _rtnInitControl;
      if(_rtnInitControl.length > 0) this.selItem = "";

      const dso1 = {
        type: "list",
        selpro: "LG_SEL_9620110_1",
        para: [75],
      };
      const res1 = await this._dsoCall(dso1, "select", false);
      this.cboProcess = res1;
      if(res1.length > 0) this.selProcess = "";

    },
    initHeader() {
      this.headerGrdD = [
        { dataField: "WP_NAME", caption: this.$t("wp_name"), width: 160, allowEditing: false, }, 
        { dataField: "LINE", caption: this.$t("line"), width: 120, allowEditing: false, }, 
        { dataField: "ITEM_PIC", caption: this.$t("item_pic"), width: 120, allowEditing: false, visible: false}, 
        { dataField: "ITEM_CODE", caption: this.$t("item_code"), width: 120, allowEditing: false, }, 
        { dataField: "ITEM_NAME", caption: this.$t("item_name"), width: 120, allowEditing: false, }, 
        { dataField: "MOLD_ID", caption: this.$t("mold_id"), width: 120, allowEditing: false, },
        { dataField: "WORK_SHIFT", caption: this.$t("work_shift"), width: 120, allowEditing: false, },
        { dataField: "TLG_WI_PLAN_PK", caption: this.$t("tlg_wi_plan_pk"), width: 120, allowEditing: false, visible: false},
        { dataField: 'ATT01', caption: this.$t('07~08 19~20'), allowEditing: false, renderer: () =>{ return '<span>07~08<br>19~20</span>'; } },
        { dataField: 'ATT02', caption: this.$t('08~09 20~21'), allowEditing: false, renderer: () =>{ return '<span>08~09<br>20~21</span>'; } },
        { dataField: 'ATT03', caption: this.$t('09~10 21~22'), allowEditing: false, renderer: () =>{ return '<span>09~10<br>21~22</span>'; } },
        { dataField: 'ATT04', caption: this.$t('10~11 22~23'), allowEditing: false, renderer: () =>{ return '<span>10~11<br>22~23</span>'; } },
        { dataField: 'ATT05', caption: this.$t('11~12 23~00'), allowEditing: false, renderer: () =>{ return '<span>11~12<br>23~00</span>'; } },
        { dataField: 'ATT06', caption: this.$t('12~13 00~01'), allowEditing: false, renderer: () =>{ return '<span>12~13<br>00~01</span>'; } },
        { dataField: 'ATT07', caption: this.$t('13~14 01~02'), allowEditing: false, renderer: () =>{ return '<span>13~14<br>01~02</span>'; } },
        { dataField: 'ATT08', caption: this.$t('14~15 02~03'), allowEditing: false, renderer: () =>{ return '<span>14~15<br>02~03</span>'; } },
        { dataField: 'ATT09', caption: this.$t('15~16 03~04'), allowEditing: false, renderer: () =>{ return '<span>15~16<br>03~04</span>'; } },
        { dataField: 'ATT10', caption: this.$t('16~17 04~05'), allowEditing: false, renderer: () =>{ return '<span>16~17<br>04~05</span>'; } },
        { dataField: 'ATT11', caption: this.$t('17~18 05~06'), allowEditing: false, renderer: () =>{ return '<span>17~18<br>05~06</span>'; } },
        { dataField: 'ATT12', caption: this.$t('18~19 06~07'), allowEditing: false, renderer: () =>{ return '<span>18~19<br>06~07</span>'; } },
      ];
    },
  },
};
</script>

<style></style>
