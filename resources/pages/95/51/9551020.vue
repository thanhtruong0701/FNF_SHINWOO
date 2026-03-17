<template>
  <v-container fluid class="px-0 pt-0" v-resize="onResize">
    <v-card class="pa-2 py-2" tile>
      <v-row no-gutters>
        <v-col cols="12">
          <v-btn-toggle
            v-model="selectedTabIndex"
            :color="currentTheme"
            mandatory          
          >
            <v-btn small value="0">
              {{ $t("factor") }}
            </v-btn>

            <v-btn small value="1">
              {{ $t("total") }}
            </v-btn>
          </v-btn-toggle>
        </v-col>
      </v-row>
    </v-card>
    <v-row no-gutters v-show="selectedTabIndex == 0 ? true : false">
      <v-col :md="cols_left" class="clsLeft pa-2">
        <v-row align="center" justify="space-between" no-gutters>
          <v-col md="12" class="pa-1">
             <v-card class="pa-2 py-2" tile>
              <v-row align="center" justify="space-between" no-gutters>
                <v-col md="12" sm="12" class="d-flex align-center">
                   <v-select
                    :label="$t('eva_year')"
                    v-model="modelSearch.P_YYYY"
                    :items="modelEval"
                    item-value="YYYY"
                    item-text="YYYY"
                    persistent-hint
                    :disabled="isProcessing"
                     :loading="isProcessing"
                    dense
                    hide-details
                    class="pr-1"
                  ></v-select>
                     <v-select
                    :label="$t('seq')"
                    v-model="modelSearch.P_SEQ"
                    :items="modelEvalSeq"
                    item-value="SEQ"
                    item-text="SEQ"
                    persistent-hint
                    :disabled="isProcessing"
                     :loading="isProcessing"                     
                    dense
                    hide-details
                    class="pr-1"         
                  ></v-select>                               
                  <v-text-field                    
                    :label="$t('eva_title')"
                    v-model="modelSearch.EVA_TITLE"
                    persistent-hint
                    hide-details
                    dense
                    readonly
                    :loading="isProcessing"
                    class="pr-1"
                  ></v-text-field>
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
                  <v-tooltip bottom>
                    <template v-slot:activator="{ on }">
                      <v-btn
                        icon
                        tile
                        :disabled="isProcessing"
                        @click="onAddNew_Master"
                        v-on="on"
                        small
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
                        small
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
                        small
                      >
                        <v-icon>mdi-content-save</v-icon>
                      </v-btn>
                    </template>
                    <span>{{ $t("save") }}</span>
                  </v-tooltip>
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
              allowEditing: true
            },
            {
              dataField: 'FACTOR_NAME',
              caption: this.$t('factor_name'),
              allowEditing: true
            },
            {
              dataField: 'USE_YN',
              caption: this.$t('use_y_n'),
              allowEditing: true,
              dataType: 'checkbox'
            }
          ]"
          sel_procedure="LG_SEL_9551020_1"
          select_mode="MultipleHideBox"
          :auto_load="false"
          :max_height="heightGridLeft2"
          :filter_paras="[
            this.modelSearch.P_YYYY,
            this.modelSearch.P_SEQ
          ]"
          upd_procedure="LG_UPD_9551020_1"
          :update_paras="[
            'SEQ',
            'FACTOR_NAME',
            'USE_YN',
            'TLG_PROP_EVA_GRADE_M_PK',
            'TLG_PROP_EVA_PERIOD_PK'
          ]"
          :default_value='{TLG_PROP_EVA_PERIOD_PK:modelMaster.TLG_PROP_EVA_PERIOD_PK}'
          @onSelectionChanged="onSelectionChangedLeft"
          @cellClick="OncellClickGridLeft"
          @callSaveResult="oncallSaveResultM"
          @is_process="isProcessing=$event"
        />
      </v-col>
      <v-col :md="cols_right" class="pa-1" >      
        <v-card class="pa-2 py-0" outlined tile>
          <v-row align="center" justify="space-between" no-gutters class="pt-2">
           <v-col cols="1" class="d-flex align-center" >
             <v-btn
                class="ma-1 pr-1"
                icon
                tile
                color="success"
                small
                @click="onShowLeft"
              >
                <v-icon>{{
                  this.isShowLeft == true
                    ? "mdi-arrow-left-thick"
                    : "mdi-arrow-right-thick"
                }}</v-icon>
              </v-btn>
           </v-col>
            <v-col cols="11" class="text-right" >            
              <v-tooltip bottom>
                <template v-slot:activator="{ on }">
                  <v-btn
                    icon
                    tile
                    small
                    :disabled="modelMaster.PK==''?true:false"
                    @click="onAddNew_Detail"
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
                    :disabled="modelMaster.PK==''?true:false"
                    @click="onDelete_Detail"
                    v-on="on"
                    color="error"
                    small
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
                    :disabled="modelMaster.PK==''?true:false"
                    @click="onSave_Master"
                    v-on="on"
                    small
                    :loading="isProcessing"
                  >
                    <v-icon>mdi-content-save</v-icon>
                  </v-btn>
                </template>
                <span>{{ $t("save") }}</span>
              </v-tooltip>
            </v-col>
          </v-row>
          <DataGridView
            ref="grdDetail"
            :header="[
              {
                dataField: 'SEQ',
                caption: this.$t('seq'),
                allowEditing: true,
                dataType: 'number'
              },
              {
                dataField: 'VALUE_FROM',
                caption: this.$t('data_from'),
                allowEditing: true,
                dataType: 'number',
                formatFloat:2
              },
              {
                dataField: 'VALUE_TO',
                caption: this.$t('data_to'),
                allowEditing: true,
                dataType: 'number',
                formatFloat:2
              },              
              {
                dataField: 'SCORE',
                caption: this.$t('score'),
                allowEditing: true,
                dataType: 'number',
                formatFloat:2
              }  
            ]"
            sel_procedure="LG_SEL_9551020_2"
            select_mode="MultipleHideBox"
            :auto_load="false"
            :max_height="heightGridLeft"
            :filter_paras="[
              this.modelMaster.PK
            ]"
            upd_procedure="LG_UPD_9551020_2"         
            :update_paras="[
              'SEQ',
              'VALUE_FROM',
              'VALUE_TO',
              'SCORE',
              'TLG_PROP_EVA_GRADE_D_PK',
              'TLG_PROP_EVA_GRADE_M_PK'
            ]"
            :default_value="{TLG_PROP_EVA_GRADE_M_PK: this.modelMaster.PK}"
            @onSelectionChanged="onSelectChangeDetail"            
          />
        </v-card>
      </v-col>
    </v-row>
        <v-row no-gutters v-show="selectedTabIndex == 1 ? true : false">
      <v-col cols="12" class="clsLeft pa-2">
        <v-row align="center" justify="space-between" no-gutters>
          <v-col md="12" class="pa-1">
            <v-card class="pa-2 py-2" tile>
              <v-row align="center" justify="space-between" no-gutters>
                <v-col md="12" sm="12" class="d-flex align-center">
                   <v-select
                    :label="$t('eva_year')"
                    v-model="modelSearch_TT.P_YYYY"
                    :items="modelEval_TT"
                    item-value="YYYY"
                    item-text="YYYY"
                    persistent-hint
                    :disabled="isProcessing"
                     :loading="isProcessing"
                    dense
                    hide-details
                    class="pr-1"
                  ></v-select>
                     <v-select
                    :label="$t('seq')"
                    v-model="modelSearch_TT.P_SEQ"
                    :items="modelEvalSeq_TT"
                    item-value="SEQ"
                    item-text="SEQ"
                    persistent-hint
                    :disabled="isProcessing"
                     :loading="isProcessing"                     
                    dense
                    hide-details
                    class="pr-1"                 
                  ></v-select>                               
                  <v-text-field                    
                    :label="$t('eva_title')"
                    v-model="modelSearch_TT.EVA_TITLE"
                    persistent-hint
                    hide-details
                    dense
                    readonly
                    :loading="isProcessing"
                  ></v-text-field>
                  <v-btn
                    icon
                    tile
                    :color="currentTheme"
                    :disabled="isProcessing"
                    @click="onSearchTT"
                    :loading="isProcessing"
                  >
                    <v-icon>mdi-magnify</v-icon>
                  </v-btn>
                  <v-tooltip bottom>
                    <template v-slot:activator="{ on }">
                      <v-btn
                        icon
                        tile
                        :disabled="isProcessing"
                        @click="onAddNew_TT"
                        v-on="on"
                        small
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
                        @click="onDelete_TT"
                        v-on="on"
                        color="error"
                        small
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
                        @click="onSave_TT"
                        v-on="on"
                        :loading="isProcessing"
                        small
                      >
                        <v-icon>mdi-content-save</v-icon>
                      </v-btn>
                    </template>
                    <span>{{ $t("save") }}</span>
                  </v-tooltip>
                </v-col>
              </v-row>
            </v-card>
          </v-col>
        </v-row>
        <DataGridView
          ref="grdTotal"
          :header="[
            {
              dataField: 'SEQ',
              caption: this.$t('seq'),
              allowEditing: true
            },
            {
              dataField: 'VALUE_FROM',
              caption: this.$t('total_from'),
              allowEditing: true,
              formatFloat:2
            },
             {
              dataField: 'VALUE_TO',
              caption: this.$t('total_to'),
              allowEditing: true,
              formatFloat:2
            },
             {
              dataField: 'GRADE',
              caption: this.$t('grade'),
              allowEditing: true
            },            
          ]"
          sel_procedure="LG_SEL_9551020_3"
          select_mode="MultipleHideBox"
          :auto_load="false"
          :max_height="heightGridLeft3"
          :filter_paras="[
            this.modelSearch_TT.P_YYYY,
            this.modelSearch_TT.P_SEQ
          ]"
          upd_procedure="LG_UPD_9551020_3"
          :update_paras="[
            'SEQ',
            'VALUE_FROM',
            'VALUE_TO',
            'GRADE',
            'TLG_PROP_EVA_GRADE_TT_PK',
            'TLG_PROP_EVA_PERIOD_PK'
          ]"          
          @onSelectionChanged="onSelectionChangedLeft"
          @cellClick="OncellClickGridLeft"
          @callSaveResult="oncallSaveResultM"
          @is_process="isProcessing=$event"
          :default_value='{TLG_PROP_EVA_PERIOD_PK:this.modelMaster_TT.TLG_PROP_EVA_PERIOD_PK}'
        />
      </v-col>  
    </v-row>
    
    <confirm-dialog
      ref="confirm_dialog"
      @onConfirm="onDeleteMaster_tab_factor"
    ></confirm-dialog>

     <confirm-dialog
      ref="confirm_dialog_dt"
      @onConfirm="onDelDetail"
    ></confirm-dialog>

     <confirm-dialog
      ref="confirm_dialog_TT"
      @onConfirm="onDelDetail_TT"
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
import { VAlert } from 'vuetify/lib';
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
      P_YYYY: "",
      P_SEQ: "",
      p_EVA_TITLE: "",
      PK:"",
    },

    modelSearch_TT: {
      P_YYYY: "",
      P_SEQ: "",
      p_EVA_TITLE: "",
      PK:"",
    },
    cols_right: 6,
    cols_left: 6,
    item_trans_from_wh: [],
    item_trans_to_wh: [],

    txtTest: "",

    modelMaster: {
     PK:"",
     TLG_PROP_EVA_PERIOD_PK:"",
      _rowstatus: ""
    },

    modelMaster_TT: {
     PK:"",
     TLG_PROP_EVA_PERIOD_PK:"",
      _rowstatus: ""
    },

    isShowLeft: true,
    selectedRowsDataDetail: [],
    currentSelectedRowKeysDetail: [],
    selectedRowsDataDetail2: [],
    currentSelectedRowKeysDetail2: [],
    selectedRowsDataDetail3: [],
    currentSelectedRowKeysDetail3: [],
    selectedTabIndex: "0",
    modelEval:[],
    modelEvalSeq:[],
    loadStatus:true,
    selectedRowsDT:[],
	  currentSelectedDT:[],
    modelEval_TT:[],
    modelEvalSeq_TT:[]
  }),

  computed: {
    user() {
      return this.$store.getters["auth/user"];
    },
    heightGridLeft() {
      switch (this.$vuetify.breakpoint.name) {
        case "lg":
          return this.windowHeight - 215;
          break;
        case "xl":
          return this.windowHeight - 215;
          break;
        default:
          return this.windowHeight - 215;
      }
    },
    heightGridLeft2()
    {
      switch (this.$vuetify.breakpoint.name) {
        case "lg":
          return this.windowHeight - 230;
          break;
        case "xl":
          return this.windowHeight - 230;
          break;
        default:
          return this.windowHeight - 230;
      }
    },
    heightGridLeft3() {
      switch (this.$vuetify.breakpoint.name) {
        case "lg":
          return this.windowHeight - 225;
          break;
        case "xl":
          return this.windowHeight - 225;
          break;
        default:
          return this.windowHeight - 225;
      }
    },
  },
  mounted() {    
    this.InnitList()
  },

  created() {},
  watch: {
    "modelSearch.P_YYYY"(value) {
      this.modelSearch.EVA_TITLE = ''
      this.modelEvalSeq = this.modelEval.filter(x => x.YYYY == value)  
      if(this.modelEvalSeq.length > 0)
      {        
        this.modelSearch.P_SEQ =  this.modelEvalSeq[0].SEQ         
      }      
    },
     "modelSearch.P_SEQ"(value) {       
      this.modelSearch.EVA_TITLE =this.modelEvalSeq.filter(x => x.SEQ == value)[0].EVA_TITLE
      this.modelMaster.TLG_PROP_EVA_PERIOD_PK = this.modelEvalSeq.filter(x => x.SEQ == value)[0].PK 
      this.$refs.grdLeft.Clear()
      this.$refs.grdDetail.Clear()
    },
    "modelMaster.PK"(value)
    {
      this.$refs.grdDetail.loadData()
    },


  "modelSearch_TT.P_YYYY"(value) {
      this.modelSearch_TT.EVA_TITLE = ''
      this.modelEvalSeq_TT = this.modelEval_TT.filter(x => x.YYYY == value)  
      if(this.modelEvalSeq_TT.length > 0)
      {        
        this.modelSearch_TT.P_SEQ =  this.modelEvalSeq_TT[0].SEQ         
      }
    },
     "modelSearch_TT.P_SEQ"(value) {       
      this.modelSearch_TT.EVA_TITLE =this.modelEvalSeq_TT.filter(x => x.SEQ == value)[0].EVA_TITLE
      this.modelMaster_TT.TLG_PROP_EVA_PERIOD_PK = this.modelEvalSeq_TT.filter(x => x.SEQ == value)[0].PK
      this.$refs.grdTotal.Clear()

    },
    "modelMaster_TT.PK"(value)
    {
      this.$refs.grdTotal.loadData()
    }



  },

  methods: {
    onSearchLeft() {
      this.$refs.grdLeft.loadData();
    },
    onSearchTT() {
      this.$refs.grdTotal.loadData();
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
          this.cols_left = 6;
          this.cols_right = 6;
        } else {
          this.cols_left = 6;
          this.cols_right = 6;
        }
      }
    },

    onSetmodelSearch() {
      this.modelMaster = {
        EVA_TITLE: "",
        YYYY: "",
        SEQ: "",
        FROM_DT: "",
        TO_DT: "",
        DESCRIPTION: "",
        PK: "",
        _rowstatus: ""
      };
    },

    onAddNew_Master() {
      if(this.modelMaster.TLG_PROP_EVA_PERIOD_PK == '' || this.modelMaster.TLG_PROP_EVA_PERIOD_PK == null)
      {
         this.$refs.alertDialog.showAlert(
              "error",
              "Error",
              "PLEASE_SELECT_EVAL_YEAR_AND_SEQ"
            );
        return 
      }  
      this.$refs.grdLeft.addRow();
    },

    onAddNew_TT() {
      if(this.modelMaster_TT.TLG_PROP_EVA_PERIOD_PK == '' || this.modelMaster_TT.TLG_PROP_EVA_PERIOD_PK == null)
      {
         this.$refs.alertDialog.showAlert(
              "error",
              "Error",
              "PLEASE_SELECT_EVAL_YEAR_AND_SEQ"
            );
        return 
      }  
      this.$refs.grdTotal.addRow();
    },    

    onDelete_Master() {
      this.$refs.confirm_dialog.showConfirm(
        this.$t("do_you_want_to_delete_data"),"warning"
      );
    },

    onDelete_TT() {
      this.$refs.confirm_dialog_TT.showConfirm(
        this.$t("do_you_want_to_delete_data"),"warning"
      );
    },

   onDelete_Detail() {
      this.$refs.confirm_dialog_dt.showConfirm(
        this.$t("do_you_want_to_delete_data"),"warning"
      );
    },

    async onSave_Master() {
      try {     
        const save_data = await this.$refs.grdLeft.saveData()      
      } catch (err) {
        console.log(err);
      }
    },

     async onSave_TT() {
      try {     
        const save_data = await this.$refs.grdTotal.saveData()      
      } catch (err) {
        console.log(err);
      }
    },

   async onDeleteMaster_tab_factor()
    {
      try {     
        const del_data = await [
         this.$refs.grdLeft.deleteRows(),
         this.onSave_Master()
        ] 
      } catch (err) {
        console.log(err);
      }      
    },

   async onDelDetail()
    {
      try {     
        const del_data = await [
         this.$refs.grdDetail.deleteRows(),
         this.onSave_Master()
        ] 
      } catch (err) {
        console.log(err);
      }      
    },

   async onDelDetail_TT()
    {
      try {     
        const del_data = await [
         this.$refs.grdTotal.deleteRows(),
         this.onSave_TT()
        ] 
      } catch (err) {
        console.log(err);
      }      
    },



    

    onSelectionChangedLeft(e) {
      this.selectedRowsData = e.selectedRowsData;
      this.currentSelectedRowKeys = e.currentSelectedRowKeys;
    },

    onSelectChangeDetail(e) {
      this.selectedRowsDT = e.selectedRowsData;
      this.currentSelectedDT = e.currentSelectedRowKeys;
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
        if (p_action == "delete") {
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
      this.modelMaster.PK = e.data.TLG_PROP_EVA_GRADE_M_PK;     
    },
    OncellClickGridLeftgrdDetail(e) {},
    OncellClickGridLeftgrdDetail2(e) {},
    OncellClickGridLeftgrdDetail3(e) {},

    onAddNew_Detail()
    {
        this.$refs.grdDetail.addRowStruct({
        SEQ: "",
        VALUE_FROM: "",
        VALUE_TO:  "",
        TLG_PROP_EVA_GRADE_D_PK: "",
        TLG_PROP_EVA_GRADE_M_PK : this.modelMaster.PK
      });      
    },

    
    async getDataList(p_procedure, p_param = []) {
      let dso = {};

      if (p_param.length == 0) {
        dso = {
          type: "list",
          selpro: p_procedure
        };
      } else {
        dso = {
          type: "list",
          selpro: p_procedure,
          para: p_param
        };
      }

      let result = await this._dsoCall(dso, "select", false);

      if (result) {
        return result;
      } else {
        return [];
      }
    },
     async InnitList() {    
       const create_data = await this.onAutoCreate() 
       this.modelEval = await this.getDataList("LG_SEL_9551020_EVAL"),      
      this.modelEval_TT = this.modelEval 
               
      
     // await Promise.all(promises);
    },

   async oncallSaveResultM(e)
    {
      this.loadStatus = e
      if(e)
      {
       const save_dt = await this.$refs.grdDetail.saveData()
      }
    },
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
