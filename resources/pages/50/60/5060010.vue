<template>
<v-container fluid class="px-0 pt-0" v-resize="onResize">
  <v-row align="center" justify="space-between" no-gutters class="pt-2">
    <!-- <v-row align="center" justify="space-between" no-gutters> -->
    <v-col md="12" sm="12" cols="12" class="d-flex align-center">
      <v-select v-model="lstCompany" :items="itemCompany" item-text="TEXT" item-value="PK" :label="$t('company')" class="pr-2" @change="onChangeWHType($event)" :disabled="isProcessing" dense hide-details persistent-hint></v-select>
      <v-select v-model="lstWHGroup" :items="itemWHGroup" item-text="CODE_NM" item-value="CODE" :label="$t('warehouse_group')" class="pr-2" @change="onChangeWHType($event)" :disabled="isProcessing" dense hide-details persistent-hint></v-select>
      <v-select v-model="lstWareHouse" :items="itemWarehouse" item-text="WH_NAME" item-value="PK" :label="$t('warehouse')" class="pr-2" :disabled="isProcessing" dense hide-details persistent-hint></v-select>
      <v-select v-model="lstUseYN" :items="itemUseYN" item-text="CODE_NM" item-value="CODE" :label="$t('use_y_n')" class="pr-2" :disabled="isProcessing" dense hide-details persistent-hint></v-select>
      <date-picker :label="$t('from_date')" @returnValue="inputFromDate = $event" :inputValue="inputFromDate" class="pr-2"></date-picker>
      <date-picker :label="$t('to_date')" @returnValue="inputToDate = $event" :inputValue="inputToDate" class="pr-2"></date-picker>
      <v-btn icon tile :color="currentTheme" @click="onSearch">
        <v-icon>mdi-magnify</v-icon>
      </v-btn>
    </v-col>
    <!-- <v-col md="1" sm="1" cols="12">

                  </v-col>        
        <v-col md="1" sm="1" cols="12">

                  </v-col>  
        <v-col md="1" sm="1" cols="12">

                  </v-col>  -->
    <!-- <v-col md="1" sm="1" cols="12"> -->

    <!-- <v-menu
                        ref="startMenu2"
                        v-model="startMenu2"
                        :close-on-content-click="false"
                        :nudge-right="40"
                        :return-value.sync="inputFromDate"
                        transition="scale-transition"
                        min-width="290px"
                        offset-y
                      >
                        <template v-slot:activator="{ on }">
                          <v-text-field
                            v-model="inputFromDate"
                            class="mt-3"                            
                            :label="$t('from_date')"
                            dense
                            readonly
                            outlined
                            hide-details
                            v-on="on"
                          ></v-text-field>
                        </template>
                        <v-date-picker v-model="inputFromDate" no-title scrollable>
                          <v-spacer></v-spacer>
                          <v-btn text color="primary" @click="startMenu2 = false">Cancel</v-btn>
                          <v-btn text color="primary" @click="$refs.startMenu2.save(inputFromDate)">OK</v-btn>
                        </v-date-picker>
                      </v-menu>                  -->
    <!-- </v-col> -->
    <!-- <v-col md="1" sm="1" cols="12"> -->

    <!-- <v-menu
                        ref="startMenu3"
                        v-model="startMenu3"
                        :close-on-content-click="false"
                        :nudge-right="40"
                        :return-value.sync="inputToDate"
                        transition="scale-transition"
                        min-width="290px"
                        offset-y
                      >
                        <template v-slot:activator="{ on }">
                          <v-text-field
                            v-model="inputToDate"
                            class="mt-3"                            
                            :label="$t('to_date')"
                            dense
                            readonly
                            outlined
                            hide-details
                            v-on="on"
                          ></v-text-field>
                        </template>
                        <v-date-picker v-model="inputToDate" no-title scrollable>
                          <v-spacer></v-spacer>
                          <v-btn text color="primary" @click="startMenu3 = false">Cancel</v-btn>
                          <v-btn text color="primary" @click="$refs.startMenu3.save(inputToDate)">OK</v-btn>
                        </v-date-picker>
                      </v-menu> -->
    <!-- </v-col>     -->
    <!-- <v-col md="1" sm="1" cols="12">

                  </v-col>  -->
    <!-- <v-col md="1" sm="1" cols="12">

        </v-col>  -->
    <!-- <v-col sm="4" lg="3" cols="12">
          <v-select dense cache-items hide-details outlined item-value="PK" item-text="TEXT" :label="$t('org')" :items="orgList" v-model="selectedOrg"></v-select>
        </v-col>
        <v-col sm="4" lg="3" cols="12">
          <v-select dense cache-items hide-details outlined item-value="PK" item-text="TEXT" :label="$t('work_group')" :items="wgList" v-model="selectedWg"></v-select>
        </v-col>
        <v-col sm="4" lg="4" cols="12">
            <v-row align="center" justify="space-between">
                <v-col lg="4" cols="12" class="pr-0">
                  <v-select dense cache-items hide-details outlined item-value="PK" item-text="TEXT" :label="$t('search by')" :items="searchTypeList" v-model="selectSearchList"></v-select>
                </v-col>
                <v-col lg="8" cols="12" >
                  <v-text-field clearable dense hide-details outlined v-model="searchText"></v-text-field>
                </v-col>
            </v-row>
        </v-col>
        <v-col sm="4" lg="2" cols="12" class="text-right">
          <v-btn icon tile :color="currentTheme"  @click="onSearch">
            <v-icon>mdi-magnify</v-icon>
          </v-btn>
          <v-btn icon tile color="success"  @click="onAddNew">
            <v-icon>mdi-plus-thick</v-icon>
          </v-btn>
          <v-btn icon tile :color="currentTheme"  @click="onSave">
            <v-icon>mdi-content-save</v-icon>
          </v-btn>
        </v-col> -->
  </v-row>
  <!-- <v-row align="center" justify="space-between" no-gutters> -->
  <v-row align="center" no-gutters class="my-1" justify="space-between">
    <v-col md="12" sm="12" cols="12" class="d-flex align-center">
      <v-select v-model="lstWHTree" :items="itemWHTree" item-text="NAME_TYPE" item-value="PK" :label="$t('w/h tree')" class="pr-2" :disabled="isProcessing" dense hide-details persistent-hint></v-select>
      <v-select v-model="lstItem" :items="itemItemList" item-text="GRP_NM" item-value="PK" :label="$t('item')" class="pr-2" :disabled="isProcessing" dense hide-details persistent-hint></v-select>
      <v-text-field label="Item" v-model="txtItem" class="pr-2" placeholder="Item" :disabled="isProcessing" dense hide-details persistent-hint></v-text-field>
      <v-checkbox v-model="checkbox_bal" :value="true ? 'Y' : 'N'" :label="$t('bal_0')" class="pr-2" :disabled="isProcessing" dense hide-details persistent-hint></v-checkbox>
      <v-select v-model="lstReportList" :items="itemReportList" item-text="NAME" item-value="CODE" :label="$t('report list')" class="pr-2" dense hide-details persistent-hint :disabled="isProcessing"></v-select>
      <v-btn icon tile color="success" @click="onReport" :title="$t('btnexcel')" class="pr-2" :disabled="isProcessing">
        <v-icon>mdi-file-excel</v-icon>
      </v-btn>
    </v-col>
    <!-- <v-col md="1" sm="1" cols="12">

                  </v-col>  
         <v-col md="1" sm="1" cols="12">

            </v-col> 

         <v-col md="1" sm="1" cols="12">

        </v-col>  

        <v-col md="1" sm="1" cols="12">

                  </v-col> -->

    <!-- <v-col md="2" sm="2" cols="12">
                  <v-radio-group v-model="radioGroup" :row="true">
                  <v-radio                    
                    key='ALL'
                    label="ALL"
                    value="ALL"
                  ></v-radio>
                    <v-radio                    
                    key='In/Others'
                    label='In/Others'
                    value='In/Others'
                  ></v-radio> -->
    <!-- <v-radio
                    v-for="n in 3"
                    :key="n"
                    :label="`Radio ${n}`"
                    :value="n"
                  ></v-radio> -->
    <!-- </v-radio-group>      

                  </v-col>     -->

    <!-- <v-col md="1" sm="1" cols="12">
                  <v-checkbox
                  v-model="checkbox_loc_id"
                  label="Loc ID "
                ></v-checkbox>                
        </v-col>
        <v-col md="1" sm="1" cols="12">
                  <v-checkbox
                  v-model="checkbox_lot_no"
                  label="Lot No"
                ></v-checkbox>                
        </v-col>
       <v-col md="1" sm="1" cols="12">
                  <v-checkbox
                  v-model="checkbox_po_no"
                  label="Po No "
                ></v-checkbox>                
        </v-col>
        <v-col md="1" sm="1" cols="12">
                  <v-checkbox
                  v-model="checkbox_grade "
                  label="Grade"
                ></v-checkbox>                
        </v-col>
       <v-col md="1" sm="1" cols="12">
                  <v-checkbox
                  v-model="checkbox_in_out"
                  label="In/Out>0"
                ></v-checkbox>                
        </v-col>   -->
    <!-- <v-col md="1" sm="1" cols="12">
                    <v-select
                        v-model="lstReportList"
                        :items="itemReportList"
                        item-text="CODE_NM"
                        item-value="CHA_VALUE2"
                        :label="$t('report list')"                                           
                        persistent-hint

                         ></v-select>                
                  </v-col>                                                                      -->
  </v-row>
  <!-- <v-row align="center" justify="space-between"> -->
  <!-- <v-row align="center" no-gutters class="my-1" justify="space-between"  >

         <v-col md="1" sm="1" cols="12">
            <v-text-field
              label="Loc ID"
              v-model="txtLocID"
              placeholder="Loc ID"></v-text-field>             
            </v-col>  
         <v-col md="1" sm="1" cols="12">
            <v-text-field
              label="Po No"
              v-model="txtPoNo"
              placeholder="Po No"></v-text-field>             
            </v-col>  
         <v-col md="1" sm="1" cols="12">
            <v-text-field
              label="Lot No"
              v-model="txtLotNo"
              placeholder="Lot No"></v-text-field>             
            </v-col>  
         <v-col md="1" sm="1" cols="12">
            <v-text-field
              label="Grade"
              v-model="txtGrade"
              placeholder="Grade"></v-text-field>             
            </v-col>                                                                                                
        </v-row> -->
  <!-- <v-row>
      <v-col cols="12">
        <grid-relationship
          :relationProps="relationProps"
          ref="gridRelation"
        ></grid-relationship>
      </v-col>
    </v-row> -->
  <v-row no-gutters class="my-1" justify="space-between">
    <v-col cols="12">
      <v-card outlined tile v-resize="onResize">
        <DxDataGrid column-resizing-mode="widget" :allow-column-resizing="true" :data-source="dataList" :row-alternation-enabled="true" :show-borders="true" :show-row-lines="true" :show-column-lines="true" @row-updating="onCellChanging" @row-updated="onCellChanged" :remote-operations="{ groupPaging: false }" :repaint-changes-only="true" :column-auto-width="true" :loadPanel="{ enabled: true,  text: $t('is_loading')  }" :no-data-text="$t('no_data', 'common')" ref="userDataGrid" @cellDblClick="onCellDblClickGrd">
          <DxGroupPanel :visible="true" />

          <DxColumn data-field="GRP_NM" :allow-editing="false" :caption="$t('item_group')"></DxColumn>
          <DxColumn data-field="WH_NAME" :allow-editing="false" :caption="$t('ware_house')"></DxColumn>
          <DxColumn data-field="ITEM_CODE" :allow-editing="false" :caption="$t('item_code')"></DxColumn>
          <DxColumn data-field="ITEM_NAME" :allow-editing="false" :caption="$t('item_name')"></DxColumn>
          <DxColumn data-field="UOM" :allow-editing="false" :caption="$t('uom')"></DxColumn>
          <DxColumn data-field="STOCK_QTY" :allow-editing="false" :caption="$t('current_stock')" :format="gdpFormatNumber" data-type="number"></DxColumn>
          <DxColumn data-field="FUTURE_STOCK" :allow-editing="false" :caption="$t('next_booking')" :format="gdpFormatNumber" data-type="number"></DxColumn>
          <DxColumn data-field="BEGIN_QTY" :allow-editing="false" :caption="$t('begin_qty')" :format="gdpFormatNumber" data-type="number"></DxColumn>
          <DxColumn data-field="IN_QTY" :allow-editing="false" :caption="$t('in_qty')" :format="gdpFormatNumber" data-type="number"></DxColumn>
          <DxColumn data-field="OUT_QTY" :allow-editing="false" :caption="$t('out_qty')" :format="gdpFormatNumber" data-type="number"></DxColumn>
          <DxColumn data-field="END_QTY" :allow-editing="false" :caption="$t('end_qty')" :format="gdpFormatNumber" data-type="number"></DxColumn>
          <DxColumn data-field="BEGIN_REF_QTY" :allow-editing="false" :caption="$t('begin_ref_qty')" :format="gdpFormatNumber" data-type="number" :visible="this.cwCommonParam.SHOW_REF_QTY == 'Y'"></DxColumn>
          <DxColumn data-field="IN_REF_QTY" :allow-editing="false" :caption="$t('in_ref_qty')" :format="gdpFormatNumber" data-type="number" :visible="this.cwCommonParam.SHOW_REF_QTY == 'Y'"></DxColumn>
          <DxColumn data-field="OUT_REF_QTY" :allow-editing="false" :caption="$t('out_ref_qty')" :format="gdpFormatNumber" data-type="number" :visible="this.cwCommonParam.SHOW_REF_QTY == 'Y'"></DxColumn>
          <DxColumn data-field="END_REF_QTY" :allow-editing="false" :caption="$t('end_ref_qty')" :format="gdpFormatNumber" data-type="number" :visible="this.cwCommonParam.SHOW_REF_QTY == 'Y'"></DxColumn>
          <DxColumn data-field="BEGIN_REF_QTY_2" :allow-editing="false" :caption="$t('begin_ref_qty_2')" :format="gdpFormatNumber" data-type="number" :visible="this.cwCommonParam.SHOW_REF_QTY_2 == 'Y'"></DxColumn>
          <DxColumn data-field="IN_REF_QTY_2" :allow-editing="false" :caption="$t('in_ref_qty_2')" :format="gdpFormatNumber" data-type="number" :visible="this.cwCommonParam.SHOW_REF_QTY_2 == 'Y'"></DxColumn>
          <DxColumn data-field="OUT_REF_QTY_2" :allow-editing="false" :caption="$t('out_ref_qty_2')" :format="gdpFormatNumber" data-type="number" :visible="this.cwCommonParam.SHOW_REF_QTY_2 == 'Y'"></DxColumn>
          <DxColumn data-field="END_REF_QTY_2" :allow-editing="false" :caption="$t('end_ref_qty_2')" :format="gdpFormatNumber" data-type="number" :visible="this.cwCommonParam.SHOW_REF_QTY_2 == 'Y'"></DxColumn>

          <DxSummary>
            <DxGroupItem column="STOCK_QTY" summary-type="sum" :align-by-column="true" display-format="{0}" :value-format="gdpFormatNumber">
            </DxGroupItem>

            <DxGroupItem column="FUTURE_STOCK" summary-type="sum" :align-by-column="true" display-format="{0}" :value-format="gdpFormatNumber">
            </DxGroupItem>
            <DxGroupItem column="BEGIN_QTY" summary-type="sum" :align-by-column="true" display-format="{0}" :value-format="gdpFormatNumber">
            </DxGroupItem>
            <DxGroupItem column="IN_QTY" summary-type="sum" :align-by-column="true" display-format="{0}" :value-format="gdpFormatNumber">
            </DxGroupItem>

            <DxGroupItem column="OUT_QTY" summary-type="sum" :align-by-column="true" display-format="{0}" :value-format="gdpFormatNumber">
            </DxGroupItem>

            <DxGroupItem column="END_QTY" summary-type="sum" :align-by-column="true" display-format="{0}" :value-format="gdpFormatNumber">
            </DxGroupItem>

            <DxTotalItem column="STOCK_QTY" summary-type="sum" show-in-column="STOCK_QTY" display-format="Total {0}" :value-format="gdpFormatNumber" />

            <DxTotalItem column="FUTURE_STOCK" summary-type="sum" show-in-column="FUTURE_STOCK" display-format="{0}" :value-format="gdpFormatNumber" />

            <DxTotalItem column="BEGIN_QTY" summary-type="sum" show-in-column="BEGIN_QTY" display-format="{0}" :value-format="gdpFormatNumber" />

            <DxTotalItem column="IN_QTY" summary-type="sum" show-in-column="IN_QTY" display-format="{0}" :value-format="gdpFormatNumber" />

            <DxTotalItem column="OUT_QTY" summary-type="sum" show-in-column="OUT_QTY" display-format="{0}" :value-format="gdpFormatNumber" />

            <DxTotalItem column="END_QTY" summary-type="sum" show-in-column="END_QTY" display-format="{0}" :value-format="gdpFormatNumber" />

            <DxTotalItem column="BEGIN_REF_QTY" summary-type="sum" show-in-column="BEGIN_REF_QTY" display-format="{0}" :value-format="gdpFormatNumber" />

            <DxTotalItem column="IN_REF_QTY" summary-type="sum" show-in-column="IN_REF_QTY" display-format="{0}" :value-format="gdpFormatNumber" />

            <DxTotalItem column="OUT_REF_QTY" summary-type="sum" show-in-column="OUT_REF_QTY" display-format="{0}" :value-format="gdpFormatNumber" />

            <DxTotalItem column="END_REF_QTY" summary-type="sum" show-in-column="END_REF_QTY" display-format="{0}" :value-format="gdpFormatNumber" />

            <DxTotalItem column="BEGIN_REF_QTY_2" summary-type="sum" show-in-column="BEGIN_REF_QTY_2" display-format="{0}" :value-format="gdpFormatNumber" />

            <DxTotalItem column="IN_REF_QTY_2" summary-type="sum" show-in-column="IN_REF_QTY_2" display-format="{0}" :value-format="gdpFormatNumber" />

            <DxTotalItem column="OUT_REF_QTY_2" summary-type="sum" show-in-column="OUT_REF_QTY_2" display-format="{0}" :value-format="gdpFormatNumber" />

            <DxTotalItem column="END_REF_QTY_2" summary-type="sum" show-in-column="END_REF_QTY_2" display-format="{0}" :value-format="gdpFormatNumber" />

          </DxSummary>

          <DxEditing :allow-updating="true" mode="cell" />
          <DxSelection mode="single" show-check-boxes-mode="none" />

          <DxFilterRow :visible="false" />
          <DxHeaderFilter :visible="false" />
          <DxFilterPanel :visible="false" />
        </DxDataGrid>
      </v-card>
    </v-col>
  </v-row>
  <Popup ref="refPopup" />
</v-container>
</template>

<script>
import moment from "moment";
// import GridRelationship from "@/components/part/50/60/5060010_grid";
import DatePicker from "@/components/control/DatePicker";
import CellGridCheckbox from "@/components/table/CellGridCheckbox";
import {
  DxDataGrid,
  DxPager,
  DxPaging,
  DxSummary,
  DxTotalItem,
  DxColumn,
  DxSelection,
  DxFilterRow,
  DxHeaderFilter,
  DxFilterPanel,
  DxGroupItem,
  DxGrouping,
  DxGroupPanel,
  DxValueFormat,
  DxScrolling
} from "devextreme-vue/data-grid";

export default {
  layout: "default",
  middleware: "user",

  components: {
    Popup: () => import("@/pages/50/60/5060010_popup"),
    //  GridRelationship, 
    "date-picker": DatePicker,
    CellGridCheckbox,
    DxDataGrid,
    DxSummary,
    DxTotalItem,
    DxColumn,
    DxPaging,
    DxSelection,
    DxFilterRow,
    DxHeaderFilter,
    DxFilterPanel,
    DxGroupItem,
    DxGrouping,
    DxGroupPanel,
    DxValueFormat,
    DxScrolling
  },

  data: () => ({
    orgList: [],
    selectedOrg: "",

    wgList: [],
    selectedWg: "",

    searchList: [],
    selectSearchList: "1",

    searchText: "",
    relationProps: [],

    lstCompany: "",
    itemCompany: [],

    lstWHGroup: "",
    itemWHGroup: [],
    lstWareHouse: "",
    itemWarehouse: [],
    lstUseYN: "ALL",
    itemUseYN: [{
        CODE: "ALL",
        CODE_NM: "ALL"
      },
      {
        CODE: "Y",
        CODE_NM: "Y"
      },
      {
        CODE: "N",
        CODE_NM: "N"
      }
    ],
    startMenu2: false,
    startMenu3: false,
    inputFromDate: "",
    inputToDate: "",
    // lstGroupTotal: [],
    // itemGroupTotal: [
    //   { CODE: "10|", CODE_NM: "Grand Total" },
    //   { CODE: "20", CODE_NM: "Sub by ItemGroup" },
    //   { CODE: "30", CODE_NM: "Sub by Item" },
    //   { CODE: "40", CODE_NM: "Sub by Po No" }
    // ],
    radioGroup: "ALL",
    lstWHTree: "",
    itemWHTree: [],
    lstReportList: "",
    itemReportList: [],
    lstItem: "",
    itemItemList: [],
    txtPoNo: "",
    checkbox_bal: "N",
    checkbox_loc_id: "N",
    checkbox_lot_no: "N",
    checkbox_po_no: "N",
    checkbox_grade: "N",
    checkbox_in_out: "N",
    txtItem: "",
    txtLocID: "",
    txtLotNo: "",
    txtGrade: "",
    dataList: [],
    relation_list: [],
    beforeDataUpdate: [],
    gdpFormatNumber: {
      type: "###,###,###.00",
      precision: 1
    }
  }),

  computed: {
    getUser: function () {
      return this.$store.getters["auth/user"];
    },
    limitHeight() {
      switch (this.$vuetify.breakpoint.name) {
        case "lg":
          return this.windowHeight * 0.53;
          break;
        case "xl":
          return this.windowHeight * 0.7;
          break;
        default:
          return this.windowHeight * 0.53;
      }
    },
    cwCommonParam() {
      return {
        ...this.$store.getters["auth/cwCommonParam"]
      }
    }
    /*searchTypeList: function() {
        return [
          { TEXT: this.$t('emp_id'), PK: '1' },
          { TEXT: this.$t('emp_name'), PK: '2' }
        ]
      }*/
  },

  mounted() {
    this.BodyInit()
    // this.getCompany();
    // this.getWareHouseGroup(),
    //   this.getReportList(),
    //   // (this.lstGroupTotal = "10"),
    //   this.getWareHouseTree(),
    //   this.getItemGroup(),
    //   (this.inputFromDate = this.CurrentDate()),
    //   (this.inputToDate = this.CurrentDate());

    //this.lstGroupTotal.CODE = '10',
    //this.getReportList(),
    //this.lstReportList.CHA_VALUE2= 'rpt_bisc00020_5.aspx',
    //this.lstReportList= 'rpt_bisc00020_5.aspx',
  },

  filters: {
    // formatOrg(value, orgList) {
    //   let text = "";
    //   const found = orgList.find(item => item.PK === value);
    //   if (found) {
    //     text = found.TEXT.replace(/\./g, "");
    //   }
    //   return text;
    // }
  },

  methods: {
    async BodyInit() {
      const promises = [

        this.getCompany(),
        this.getWareHouseGroup(),
        this.getReportList(),
        this.getWareHouseTree(),
        this.getItemGroup(),

      ];
      await Promise.all(promises);
      // (this.inputFromDate = this.CurrentDate()),
      // (this.inputToDate = this.CurrentDate());
      if (this.itemCompany.length > 0) {
        this.lstCompany = this.itemCompany[0].PK
      }
      if (this.itemWHGroup.length > 0) {
        this.lstWHGroup = this.itemWHGroup[0].CODE
        this.onChangeWHType('A')
      }
    },
    async getCompany() {
      const dso = {
        type: "list",
        selpro: "sys_sel_list_company",
        para: [this.getUser.PK] //type array[]
      };
      this.itemCompany = await this._dsoCall(dso, "select", false);
    },
    async getWareHouseGroup() {
      const dso = {
        type: "list",
        selpro: "LG_SEL_5060010_WHTYPE",
        para: [this.getUser.USER_ID] //type array[]
      };
      this.itemWHGroup = await this._dsoCall(dso, "select", false);
    },
    async getWareHouse(params) {
      const dso = {
        type: "list",
        selpro: "LG_SEL_5060010_WAREHOUSE",
        para: params //type array[]
      };
      this.itemWarehouse = await this._dsoCall(dso, "select", false);
    },

    onChangeWHType(event) {
      this.getWareHouse([
        "",
        this.getUser.PK,
        "CHECKING_WH",
        this.lstWHGroup,
        this.lstCompany,
        "",
        this.lstUseYN
      ]);
    },
    async getWareHouseTree() {
      const dso = {
        type: "list",
        selpro: "LG_SEL_5060010_WHTREE",
        para: [this.getUser.USER_ID] //type array[]
      };
      this.itemWHTree = await this._dsoCall(dso, "select", false);
    },
    async getReportList() {
      const dso = {
        type: "list",
        selpro: "LG_SEL_5060010_REPORTLIST",
        para: [this.getUser.USER_ID] //type array[]
      };
      this.itemReportList = await this._dsoCall(dso, "select", false);
      if (this.itemReportList.length > 0) {
        this.lstReportList = this.itemReportList[0].CODE;
      }
    },
    async getItemGroup() {
      const dso = {
        type: "list",
        selpro: "LG_SEL_5060010_ITEMGROUP",
        para: [this.getUser.USER_ID] //type array[]
      };
      this.itemItemList = await this._dsoCall(dso, "select", false);
    },
    onSearch() {
      let params = [
        this.inputFromDate.split("-").join(""),
        this.inputToDate.split("-").join(""),
        this.lstWHGroup == null ? '' : this.lstWHGroup,
        this.lstWareHouse == null ? '' : this.lstWareHouse,
        this.lstUseYN,
        this.lstItem,
        this.txtItem,
        this.checkbox_bal,
        this.lstWHTree,
        this.lstCompany,
        this.getUser.PK
      ];

      // this.$refs.gridRelation.getDataGrid(params);
      this.getDataGrid(params);
    },

    CurrentDate() {
      let date = new Date();
      let yyyy = date.getFullYear();
      let month = ("0" + (date.getMonth() + 1)).slice(-2);
      let day = ("0" + date.getDate()).slice(-2);
      return yyyy + "-" + month + "-" + day;
    },
    async onReport() {
      try {
        let params2 = [
          this.inputFromDate.split("-").join(""),
          this.inputToDate.split("-").join(""),
          this.lstWHGroup == null ? '' : this.lstWHGroup,
          this.lstWareHouse == null ? '' : this.lstWareHouse,
          this.lstUseYN,
          this.lstItem,
          this.txtItem,
          this.checkbox_bal,
          this.lstWHTree,
          this.lstCompany,
          this.getUser.PK
        ];
        let wh_name = ''
        if (this.itemWarehouse.filter((item) => item.PK == this.lstWareHouse).length > 0) {
          wh_name = this.itemWarehouse.filter((item) => item.PK == this.lstWareHouse)[0].WH_NAME
        }

        this.processingDialog = true;
        var res = null;
        res = await this.$axios.$get("/report/rpt5060010/report1", {
          responseType: "blob",
          params: {
            para: params2,
            warehouse: wh_name,
            fromDate: this.inputFromDate,
            toDate: this.inputToDate
          }
        });

        if (res) {
          this.processingDialog = false;

          let blob = new Blob([res], {
            type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"
          });

          this.showNotification( "success", this.$t("export_report_successful"), "", 4000 );

          let url = (window.URL ?
            window.URL :
            window.webkitURL
          ).createObjectURL(blob);
          //console.log(url)
          window.open(url);

          // let url = window.URL.createObjectURL(blob);
          // //console.log(url)
          // window.open(url);

        } else {
          this.processingDialog = false; this.showNotification( "danger", this.$t("fail_to_export_report"), "", 4000 );
        }
      } catch (e) {
        this.processingDialog = false;
        this.showNotification("danger", e.message, "", 4000);
      }
    },

    async getDataGrid(p_params) {
      const dso = {
        type: "grid",
        selpro: "LG_SEL_5060010_GRID",
        para: p_params //type array[]
      };
      this.dataList = await this._dsoCall(dso, "select", false);
    },

    onCellChanging(data) {
      this.beforeDataUpdate = JSON.parse(JSON.stringify(data.oldData));
    },

    onCellChanged(data) {
      let afterUpdateData = data.data;
      let bCheck =
        JSON.stringify(this.beforeDataUpdate) ===
        JSON.stringify(afterUpdateData); // check change data

      if (!bCheck) {
        for (let i = 0; i < this.dataList.length; i++) {
          if (data.data.PK === this.dataList[i].PK) {
            this.dataList[i]._rowstatus = "u";
            break;
          }
        }
      }

      this.beforeDataUpdate = [];
    },

    onCellPrepared(info) {
      var mergeColumns = 2;
      if (isNaN(info.rowIndex)) return;

      if (info.columnIndex < mergeColumns) {
        if (info.rowIndex == 0 || values[info.columnIndex] != info.value) {
          values[info.columnIndex] = info.value;
        } else {
          console.log(info.cellElement.style);
          info.cellElement.style.fontSize = "0";
        }
      }
    },

    async onCellDblClickGrd(row) {
      let TYPE = null;
      if (row.column.dataField === "IN_QTY" && row.data.IN_QTY) {
        TYPE = "TOTAL_IN";
      } else if (row.column.dataField === "OUT_QTY" && row.data.OUT_QTY) {
        TYPE = "TOTAL_OUT";
      } else {
        return;
      }

      this.$refs.refPopup.ITEM_PK = row.data.ITEM_PK;
      this.$refs.refPopup.FROM_DATE = this.inputFromDate;
      this.$refs.refPopup.TO_DATE = this.inputToDate;
      this.$refs.refPopup.TYPE = TYPE;
      this.$refs.refPopup.DETAIL_PK = row.data.WH_PK;
      this.$refs.refPopup.dialogIsShow = true;
    },

    //  async getOrgList()
    //  {

    //   const dso={
    //         type:'list',
    //         selpro:'SYS_SEL_LIST_ORG',
    //         para: [ '' ],   //type array[]
    //       }
    //   this.orgList = await this._dsoCall(dso,'select',false);

    //   },

    //   async getWgList()
    //   {

    //     const dso={
    //         type:'list',
    //         selpro:'SYS_SEL_LIST_WG',
    //         para: [ this.getUser.TCO_COMPANY_PK, this.getUser.HR_LEVEL ] ,   //type array[]
    //       }
    //     this.wgList = await this._dsoCall(dso,'select',false);

    //   },

    //   onSearch()
    //   {
    //      let  params = [
    //               this.selectedOrg,
    //               this.selectedWg,
    //               this.selectSearchList,
    //               this.searchText ,
    //               'ALL',
    //               'ALL'
    //               ];

    //     this.$refs.gridRelation.getDataGrid(params);
    //   },

    //   onAddNew()
    //   {

    //   },

    //   onSave()
    //   {
    //     let  params = [
    //               this.selectedOrg,
    //               this.selectedWg,
    //               this.selectSearchList,
    //               this.searchText ,
    //               'ALL',
    //               'ALL'
    //               ];

    //     this.$refs.gridRelation.onSave(params);
    //   }
  }
};
</script>
