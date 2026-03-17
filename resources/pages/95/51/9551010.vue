<template>
  <v-container fluid class="px-0 pt-0" v-resize="onResize">
    <v-row no-gutters>
      <v-col :md="cols_left" class="clsLeft pa-2">
        <v-row align="center" justify="space-between" no-gutters>
          <v-col md="12" class="pa-1">
            <v-card class="pa-2 py-0" tile>
              <v-row align="center" justify="space-between" no-gutters>
                <v-col md="12" sm="12" class="d-flex align-center">
                  <date-control
                    type="years"
                    :value="modelSearch.P_YYYY"
                    @returnValue="modelSearch.P_YYYY = $event"
                    :loading="isProcessing"
                    :label="$t('eva_year')"
                  />
                  <v-btn
                    icon
                    tile
                    :color="currentTheme"
                    :disabled="isProcessing"
                    @click="onSearchLeft"
                    :loading="isProcessing"
                  >
                    <v-icon>mdi-magnify</v-icon>
                  </v-btn>
                </v-col>
              </v-row>
            </v-card>
          </v-col>
        </v-row>
        <DataGridView
          ref="grdLeft"
          :header="[
            {
              dataField: 'SEQ',
              caption: this.$t('seq'),
              allowEditing: false
            },
            {
              dataField: 'EVA_TITLE',
              caption: this.$t('eva_title'),
              allowEditing: false
            },
            {
              dataField: 'EVA_PERIOD',
              caption: this.$t('eva_period'),
              allowEditing: false
            }
          ]"
          sel_procedure="LG_SEL_9551010_1"
          select_mode="Single"
          :auto_load="false"
          :max_height="heightGridLeft"
          :filter_paras="[this.modelSearch.P_YYYY]"
          @onSelectionChanged="onSelectionChangedLeft"
          @cellClick="OncellClickGridLeft"
        />
      </v-col>
      <v-col :md="cols_right" class="pa-2">
        <v-card class="pa-2 py-0" outlined tile>
          <v-row align="center" justify="space-between" no-gutters class="pt-2">
            <v-col cols="12" class="d-flex align-center">
               <v-btn
                class="ma-1 pr-1"
                icon
                tile
                color="success"
                @click="onShowLeft"                
              >
                <v-icon>{{
                  this.isShowLeft == true
                    ? "mdi-arrow-left-thick"
                    : "mdi-arrow-right-thick"
                }}</v-icon>
              </v-btn>
              <v-text-field
                clearable
                :label="$t('eva_title')"
                v-model="modelMaster.EVA_TITLE"
                persistent-hint
                hide-details
                dense
                :loading="isProcessing"                
              ></v-text-field>
              <date-control
                type="years"
                :value="modelMaster.YYYY"
                @returnValue="modelMaster.YYYY = $event"
                :label="$t('eva_year')"
              />
              
              <v-text-field
                clearable
                :label="$t('seq')"
                type="number"
                v-model="modelMaster.SEQ"
                :disabled="isProcessing"
                persistent-hint
                hide-details
                dense
                :loading="isProcessing"
              ></v-text-field>
              <date-picker
                :label="$t('eva_period_from')"
                @returnValue="modelMaster.FROM_DT = $event"
                :inputValue="modelMaster.FROM_DT"
                defaultType="null"
              ></date-picker>
              <date-picker
                :label="$t('eva_period_to')"
                @returnValue="modelMaster.TO_DT = $event"
                :inputValue="modelMaster.TO_DT"
                defaultType="null"
              ></date-picker>
              <v-tooltip bottom>
                <template v-slot:activator="{ on }">
                  <v-btn
                    icon
                    tile
                    :disabled="isProcessing"
                    @click="onAddNew_Master"
                    v-on="on"
                    color="success"
                  >
                    <v-icon>mdi-plus-thick</v-icon>
                  </v-btn>
                </template>
                <span>{{ $t("add_new") }}</span>
              </v-tooltip>

              <v-tooltip bottom>
                <template v-slot:activator="{ on }">
                  <v-btn
                    icon
                    tile
                    :disabled="isProcessing"
                    @click="onDelete_Master"
                    v-on="on"
                    color="error"
                    :loading="isProcessing"
                  >
                    <v-icon>mdi-delete</v-icon>
                  </v-btn>
                </template>
                <span>{{ $t("delete") }}</span>
              </v-tooltip>

              <v-tooltip bottom>
                <template v-slot:activator="{ on }">
                  <v-btn
                    icon
                    tile
                    :color="currentTheme"
                    :disabled="isProcessing"
                    @click="onSave_Master"
                    v-on="on"
                    :loading="isProcessing"
                  >
                    <v-icon>mdi-content-save</v-icon>
                  </v-btn>
                </template>
                <span>{{ $t("save") }}</span>
              </v-tooltip>
            </v-col>
          </v-row>
          <v-row align="center" justify="space-between" no-gutters class="pt-2">
            <v-col md="12" class="d-flex align-center">
              <v-textarea
                :label="$t('description')"
                rows="1"
                auto-grow
                clearable
                v-model="modelMaster.DESCRIPTION"
              ></v-textarea>
            </v-col>
          </v-row>
        </v-card>
      </v-col>
    </v-row>
    <confirm-dialog
      ref="confirm_dialog"
      @onConfirm="onUpdMaster('d')"
    ></confirm-dialog>

    <alert-dialog ref="alertDialog" />
  </v-container>
</template>

<script>
import DataGridView from "@/components/control/DataGridView";
import DatePicker from "@/components/control/DatePicker";
import { exportDataGrid } from "devextreme/excel_exporter";
import confirmDialog from "@/components/dialog/ConfirmDialog";
import AlertDialog from "@/components/dialog/AlertDialog";
import { ValueType } from "exceljs";
import DateControl from "@/components/control/DateControl";
import moment from "moment";


export default {
  layout: "default",
  middleware: "user",

  components: {
    "date-picker": DatePicker,
    "date-control": DateControl,
    DataGridView,
    "confirm-dialog": confirmDialog,
    "alert-dialog": AlertDialog
  },

  data: () => ({
    modelSearch: {
      P_YYYY: ""
    },
    cols_right: 9,
    cols_left: 3,
    item_trans_from_wh: [],
    item_trans_to_wh: [],

    txtTest: "",

    modelMaster: {
      EVA_TITLE: "",
      YYYY: "",
      SEQ: "",
      FROM_DT: "",
      TO_DT: "",
      DESCRIPTION: "",
      _rowstatus: ""
    },
    isShowLeft: true,
    selectedRowsDataDetail: [],
    currentSelectedRowKeysDetail: [],
    selectedRowsDataDetail2: [],
    currentSelectedRowKeysDetail2: [],
    selectedRowsDataDetail3: [],
    currentSelectedRowKeysDetail3: [],
    addNewYN: false,
    processData:[]
  }),

  computed: {
    user() {
      return this.$store.getters["auth/user"];
    },
    heightGridLeft() {
      switch (this.$vuetify.breakpoint.name) {
        case "lg":
          return this.windowHeight - 170;
          break;
        case "xl":
          return this.windowHeight - 170;
          break;
        default:
          return this.windowHeight - 170;
      }
    }
  },
  mounted() {   
    this.onAutoCreate()
    this.onAddNew_Master();   
  },

  created() {},
  watch: {},

  methods: {
    onSearchLeft() {
      this.$refs.grdLeft.loadData();
    },
    onShowLeft() {
      if (this.isShowLeft) {
        $(".clsLeft").hide();
        this.isShowLeft = false;
        this.cols_right = 12;
      } else {
        $(".clsLeft").show();
        this.isShowLeft = true;
        if (this.windowWidth > 1919) {
          this.cols_left = 3;
          this.cols_right = 9;
        } else {
          this.cols_left = 3;
          this.cols_right = 9;
        }
      }
    },

    onSetmodelSearch() {          
      this.modelMaster = {
        EVA_TITLE: "",
        YYYY: moment().format('YYYY'),
        SEQ: "",
        FROM_DT: "",
        TO_DT: "",
        DESCRIPTION: "",
        PK: "",
        _rowstatus: ""
      };
    },

    onAddNew_Master() {
      this.onSetmodelSearch();
    },

    onDelete_Master() {
      this.$refs.confirm_dialog.showConfirm(
        this.$t("do_you_want_to_delete_data"),"warning"
      );
    },

    async onSave_Master() {
      try {
        let action = "";
        if (this.modelMaster.PK == "") {
          action = "i";
        } else {
          action = "u";
        }      
        const save_master = await this.onUpdMaster(action);
      } catch (err) {
        console.log(err);
      }
    },

    onSelectionChangedLeft(e) {
      this.selectedRowsData = e.selectedRowsData;
      this.currentSelectedRowKeys = e.currentSelectedRowKeys;
    },

    onSelectionChangedgrdDetail(e) {
      this.selectedRowsDataDetail = e.selectedRowsData;
      this.currentSelectedRowKeysDetail = e.currentSelectedRowKeys;
    },
    onSelectionChangedgrdDetail2(e) {
      this.selectedRowsDataDetail2 = e.selectedRowsData;
      this.currentSelectedRowKeysDetail2 = e.currentSelectedRowKeys;
    },
    onSelectionChangedgrdDetail3(e) {
      this.selectedRowsDataDetail3 = e.selectedRowsData;
      this.currentSelectedRowKeysDetail3 = e.currentSelectedRowKeys;
    },

    async onUpdMaster(p_action) {
      let v_masterPK = this.modelMaster.PK;
      this.modelMaster._rowstatus = p_action.toString();
      const dso = {
        type: "control",
        selpro: "LG_SEL_9551010_2",
        updpro: "LG_UPD_9551010_2",
        para: [this.modelMaster.PK],
        elname: [
          "_rowstatus",
          "PK",
          "EVA_TITLE",
          "YYYY",
          "SEQ",
          "FROM_DT",
          "TO_DT",
          "DESCRIPTION"
        ],
        data: this.modelMaster
      };
      let rows = await this._dsoCall(dso, p_action, false);
      if (rows) {
        if (p_action == "d") {
          this.onAddNew_Master();
          let index_grid_left = this.$refs.grdLeft
            .getDataSource()
            .map(function(e) {
              return e.PK;
            })
            .indexOf(v_masterPK);
          if (index_grid_left > -1) {
            this.$refs.grdLeft.getDataSource().splice(index_grid_left, 1);
          }
        } else {
          this.modelMaster = { ...rows };
        }
      }
    },    
    OncellClickGridLeft(e) {
      this.modelMaster.PK = e.data.PK;
      this.onUpdMaster("select");
    },
    OncellClickGridLeftgrdDetail(e) {},
    OncellClickGridLeftgrdDetail2(e) {},
    OncellClickGridLeftgrdDetail3(e) {},

  async onCallProcess(p_procedure_name, param , show_msg) {
      const dso = {
        type: "process",
        updpro: p_procedure_name,
        para: param
      };
      const result = await this._dsoCall(dso, "process", false);     
      if (result[0] != 0) {
        if(result)
        {            
          this.processData =  result   
          if(show_msg)
          {
           this.showNotification("success", this.$t("success"), "", 10000);
          }
        }
        return;
      }
    },    

   async onAutoCreate()
    {
      let year = moment().format('YYYY');
      let month = moment().format('MM');
      let dd = moment().format('DD');

      let eva_title = year + '-' + month
      let seq = month
      let from_dt = year + "" + month + "" + '01'
      let to_dt = moment().endOf('month').format('YYYYMMDD')
      let desc = 'Auto generated'     

         
   const load_data = await this.onCallProcess('LG_SEL_9551010_1', [year],false)
      if(this.processData.filter(x => x.SEQ == seq ).length == 0)
      {
        this.onCallProcess('LG_UPD_9551010_2' , [
        "i",
          "",
          eva_title,
          year,
          seq,
          from_dt,
          to_dt,
          desc
          ],
          true 
          )
      } 
    }

  }
};
</script>

<style scoped>
.clsRequestQty :deep() .v-text-field__slot input {
  color: red;
}
.cssTabs {
  height: 25px;
  width: 100%;
  text-align: "center";
  display: "inline-block";
  font-weight: bold;
  border: 1px;
}
</style>
