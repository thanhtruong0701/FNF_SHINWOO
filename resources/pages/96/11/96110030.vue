<template>
  <BaseTabs>
    <BaseTab :name="$t('base')">
      <v-row>
        <v-col md="6">
          <v-row>
            <v-spacer></v-spacer>
            <BaseButton icon_type="search" :btn_text="$t('search')" @onclick="$refs.grdProInfo.loadData()" />
            <BaseButton icon_type="add_new" :btn_text="$t('add_new')" @onclick="$refs.grdProInfo.addRow()" />
            <BaseButton icon_type="delete" :btn_text="$t('delete')" @onclick="$refs.grdProInfo.deleteRows()" />

            <BaseButton icon_type="save" :btn_text="$t('save')" @onclick="masterSave" />
          </v-row>
          <v-row>
            <Col26Layout>
              <BaseInput v-model="fProcess" :label="$t('process')"></BaseInput>
            </Col26Layout>
            <Col26Layout>
              <BaseSelect :label="$t('type')" v-model="fProType" :lstData="lstProType" item-text="CODE_NM" item-value="CODE" :text_all="$t('-')" />
            </Col26Layout>
          </v-row>

          <DataGridView
            ref="grdProInfo"
            :header="[
              {
                dataField: 'SEQ',
                caption: $t('SEQ'),
              },
              {
                dataField: 'PROCESS_TYPE',
                caption: $t('PROCESS_TYPE'),
                lookup: {
                  dataSource: lstProType,
                  displayExpr: 'CODE_NM',
                  valueExpr: 'CODE',
                },
              },
              {
                dataField: 'PROCESS_ID',
                caption: $t('PROCESS_ID'),
              },
              {
                dataField: 'PROCESS_NAME',
                caption: $t('process_name'),
              },

              {
                dataField: 'DESCRIPTION',
                caption: $t('DESCRIPTION'),
              },
              {
                dataField: 'ST_AMOUNT',
                caption: $t('AMOUNT'),
              },

              {
                dataField: 'PK',
                caption: $t('PK'),
                visible: false,
              },
            ]"
            sel_procedure="LG_SEL_96110030_1"
            :filter_paras="[fProcess, fProType]"
            upd_procedure="LG_UPD_96110030_1"
            :update_paras="[
              'PK',
              'SEQ',
              'PROCESS_TYPE',
              'PROCESS_ID',
              'PROCESS_NAME',
              'DESCRIPTION',
              'ST_AMOUNT',
            ]"
            :default_value="{
              TLG_LG_CODE_GROUP_PK: 1443,
            }"
            @setDataSource="setDataSource"
            @is_process="isProcessing = $event"
            @cellDblClickData="masterCellDblClickData"
          />
        </v-col>
        <v-col md="6">
          <v-row>
            <v-spacer></v-spacer>

            <BaseButton icon_type="add_new" :btn_text="$t('add_new')" @onclick="taskEntryModalShow" />
            <BaseButton icon_type="delete" :btn_text="$t('delete')" @onclick="$refs.grdProMapping.deleteRows()" />
          </v-row>
          <v-row>
            <Col26Layout>
              <BaseInput v-model="process_id" :label="$t('process_id')" readonly></BaseInput>
            </Col26Layout>
            <Col26Layout>
              <BaseInput v-model="process_name" :label="$t('process_name')" readonly></BaseInput>
            </Col26Layout>
          </v-row>

          <Modal ref="taskEntryModal" width="1200px" @close="taskEntryModalClose">
            <template v-slot:header>
              <v-row>
                <v-spacer></v-spacer>

                <BaseButton icon_type="search" :btn_text="$t('search')" @onclick="$refs.grdTaskEntry2.loadData()" />
              </v-row>
              <v-row>
                <Col26Layout>
                  <BaseInput v-model="processNameModal" :label="$t('process_name')"></BaseInput>
                </Col26Layout>
              </v-row>
            </template>
            <template v-slot:body>
              <DataGridView
                ref="grdTaskEntry2"
                :header="[
                  {
                    dataField: 'MA_TASK_ID',
                    caption: $t('MA_TASK_ID'),
                  },
                  {
                    dataField: 'MA_TASK_NAME',
                    caption: $t('MA_TASK_NAME'),
                  },
                  {
                    dataField: 'MA_TASK_TYPE',
                    caption: $t('MA_TASK_TYPE'),
                    lookup: {
                      dataSource: lstTaskType,
                      displayExpr: 'CODE_NM',
                      valueExpr: 'CODE',
                    },
                  },

                  {
                    dataField: 'DESCRIPTION',
                    caption: $t('DESCRIPTION'),
                  },

                  {
                    dataField: 'PK',
                    caption: $t('PK'),
                    visible: false,
                  },
                  {
                    dataField: 'TLG_LG_CODE_GROUP_PK',
                    caption: $t('PK'),
                    visible: false,
                  },
                ]"
                sel_procedure="LG_SEL_96110030_4"
                :filter_paras="['', processNameModal]"
                select_mode="Multiple"
                @is_process="isProcessing = $event"
              />
            </template>
          </Modal>
          <v-row>
            <DataGridView
              ref="grdProMapping"
              :header="[
                {
                  dataField: 'SEQ',
                  caption: $t('SEQ'),
                },

                {
                  dataField: 'MA_TASK_TYPE',
                  caption: $t('MA_TASK_TYPE'),
                  lookup: {
                    dataSource: lstTaskType,
                    displayExpr: 'CODE_NM',
                    valueExpr: 'CODE',
                  },
                  allowEditing: false,
                },
                {
                  dataField: 'MA_TASK_ID',
                  caption: $t('MA_TASK_ID'),
                  allowEditing: false,
                },

                {
                  dataField: 'MA_TASK_NAME',
                  caption: $t('MA_TASK_NAME'),
                  allowEditing: false,
                },

                {
                  dataField: 'TLG_MA_PROCESS_PK',
                  caption: $t('TLG_MA_PROCESS_PK'),
                  visible: false,
                },
                {
                  dataField: 'TLG_MA_TASK_PK',
                  caption: $t('TLG_MA_TASK_PK'),
                  visible: false,
                },

                {
                  dataField: 'PK',
                  caption: $t('PK'),
                  visible: false,
                },
              ]"
              sel_procedure="LG_SEL_96110030_2"
              :filter_paras="[process_pk]"
              upd_procedure="LG_UPD_96110030_2"
              :update_paras="[
                'PK',
                'SEQ',
                'TLG_MA_PROCESS_PK',
                'TLG_MA_TASK_PK',
              ]"
              :default_value="{
                TLG_MA_TASK_PK: process_pk,
              }"
              :max_height="300"
              @is_process="isProcessing = $event"
            />
          </v-row>

          <v-row>
            <v-spacer></v-spacer>

            <BaseButton icon_type="add_new" :btn_text="$t('add_new')" @onclick="linkFunction" />
            <BaseButton icon_type="delete" :btn_text="$t('delete')" @onclick="$refs.grdProCons.deleteRows()" />
            <DynamicDialog
              ref="refDynamicDialog"
              :companyPK="user.TCO_COMPANY_PK"
              :header="dynamicHeader"
              :codeLabel="codeLabel"
              :nameLabel="nameLabel"
              :dialogTitle="dialogTitle"
              :procedure="procedure"
              :moreParas="moreParas"
              :dialogKey="dialogKey"
              :autoSearch="autoSearch"
              :listLabel="listLabel"
              :listData="listData"
              @returnData="callBackDynamicDialog"
              :multiSelectMode="multiSelectMode"
            ></DynamicDialog>
          </v-row>

          <v-row>
            <DataGridView
              ref="grdProCons"
              :header="[
                {
                  dataField: 'SEQ',
                  caption: $t('SEQ'),
                },

                {
                  dataField: 'ITEM_CODE',
                  caption: $t('ITEM_CODE'),
                  allowEditing: false,
                },
                {
                  dataField: 'ITEM_NAME',
                  caption: $t('ITEM_NAME'),
                  allowEditing: false,
                },

                {
                  dataField: 'QTY',
                  caption: $t('QTY'),
                  allowEditing: false,
                },

                {
                  dataField: 'TLG_IT_ITEM_PK',
                  caption: $t('TLG_IT_ITEM_PK'),
                  visible: false,
                },
                {
                  dataField: 'TLG_MA_TASK_PK',
                  caption: $t('TLG_MA_TASK_PK'),
                  visible: false,
                },

                {
                  dataField: 'PK',
                  caption: $t('PK'),
                  visible: false,
                },
              ]"
              sel_procedure="LG_SEL_96110030_5"
              :filter_paras="[process_pk]"
              upd_procedure="LG_UPD_96110030_5"
              :update_paras="[
                'PK',
                'SEQ',
                'TLG_IT_ITEM_PK',
                'QTY',
                'TLG_MA_TASK_PK',
              ]"
              :default_value="{
                TLG_MA_TASK_PK: process_pk,
              }"
              :max_height="300"
              @is_process="isProcessing = $event"
            />
          </v-row>
        </v-col>
      </v-row>
    </BaseTab>
    <BaseTab :name="$t('task_entry')">
      <v-row>
        <v-spacer></v-spacer>
        <BaseButton icon_type="search" :btn_text="$t('search')" @onclick="$refs.grdTaskEntry.loadData()" />
        <BaseButton icon_type="add_new" :btn_text="$t('add_new')" @onclick="$refs.grdTaskEntry.addRow()" />
        <BaseButton icon_type="delete" :btn_text="$t('delete')" @onclick="$refs.grdTaskEntry.deleteRows()" />

        <BaseButton icon_type="save" :btn_text="$t('save')" @onclick="$refs.grdTaskEntry.saveData()" />
      </v-row>

      <v-row>
        <Col26Layout>
          <BaseSelect :label="$t('task_type')" v-model="fTaskType" :lstData="lstTaskType" item-text="CODE_NM" item-value="CODE" :text_all="$t('-')" />
        </Col26Layout>

        <Col26Layout>
          <BaseInput v-model="fTasKEntry" :label="$t('task_name')"></BaseInput>
        </Col26Layout>
      </v-row>

      <DataGridView
        ref="grdTaskEntry"
        :header="[
          {
            dataField: 'MA_TASK_ID',
            caption: $t('MA_TASK_ID'),
          },
          {
            dataField: 'MA_TASK_NAME',
            caption: $t('MA_TASK_NAME'),
          },
          {
            dataField: 'MA_TASK_TYPE',
            caption: $t('MA_TASK_TYPE'),
            lookup: {
              dataSource: lstTaskType,
              displayExpr: 'CODE_NM',
              valueExpr: 'CODE',
            },
          },

          {
            dataField: 'DESCRIPTION',
            caption: $t('DESCRIPTION'),
          },

          {
            dataField: 'PK',
            caption: $t('PK'),
            visible: false,
          },
          {
            dataField: 'TLG_LG_CODE_GROUP_PK',
            caption: $t('PK'),
            visible: false,
          },
        ]"
        sel_procedure="LG_SEL_96110030_4"
        :filter_paras="[fTaskType, fTasKEntry]"
        upd_procedure="LG_UPD_96110030_4"
        :update_paras="[
          'PK',
          'MA_TASK_ID',
          'MA_TASK_NAME',
          'MA_TASK_TYPE',
          'DESCRIPTION',
        ]"
        @setDataSource="setDataSourceTaskType"
        @is_process="isProcessing = $event"
      />
    </BaseTab>
    <BaseTab :name="$t('pro.type')">
      <v-row>
        <v-spacer></v-spacer>
        <BaseButton icon_type="add_new" :btn_text="$t('add_new')" @onclick="$refs.grdProType.addRow()" />
        <BaseButton icon_type="delete" :btn_text="$t('delete')" @onclick="$refs.grdProType.deleteRows()" />

        <BaseButton icon_type="save" :btn_text="$t('save')" @onclick="$refs.grdProType.saveData()" />
      </v-row>
      <DataGridView
        ref="grdProType"
        :header="[
          {
            dataField: 'ORD',
            caption: $t('ORD'),
          },
          {
            dataField: 'DEF_YN',
            caption: $t('DEFAULT'),
            dataType: 'checkbox',
          },
          {
            dataField: 'CODE',
            caption: $t('CODE'),
          },
          {
            dataField: 'CODE_NM',
            caption: $t('CODE_NM'),
          },
          {
            dataField: 'NUM_VALUE1',
            caption: $t('NUM01'),
          },
          {
            dataField: 'NUM_VALUE2',
            caption: $t('NUM02'),
          },
          {
            dataField: 'NUM_VALUE3',
            caption: $t('NUM03'),
          },

          {
            dataField: 'CHA_VALUE1',
            caption: $t('VAR01'),
          },
          {
            dataField: 'CHA_VALUE2',
            caption: $t('VAR02'),
          },
          {
            dataField: 'CHA_VALUE3',
            caption: $t('VAR03'),
          },
          {
            dataField: 'USE',
            caption: $t('USE'),
            dataType: 'checkbox',
          },
          {
            dataField: 'DESCRIPTION',
            caption: $t('DESCRIPTION'),
          },

          {
            dataField: 'PK',
            caption: $t('PK'),
            visible: false,
          },
          {
            dataField: 'TLG_LG_CODE_GROUP_PK',
            caption: $t('PK'),
            visible: false,
          },
        ]"
        sel_procedure="LG_SEL_96110030"
        :filter_paras="[1443]"
        upd_procedure="LG_UPD_96110030"
        :update_paras="[
          'PK',
          'TLG_LG_CODE_GROUP_PK',
          'ORD',
          'DEF_YN',
          'CODE',
          'CODE_NM',
          'NUM_VALUE1',
          'NUM_VALUE2',
          'NUM_VALUE3',
          'CHA_VALUE1',
          'CHA_VALUE2',
          'CHA_VALUE3',
          'USE',
          'DESCRIPTION',
        ]"
        :default_value="{
          TLG_LG_CODE_GROUP_PK: 1443,
        }"
        @setDataSource="setDataSource"
        @is_process="isProcessing = $event"
      />
    </BaseTab>

    <BaseTab :name="$t('task.type')">
      <v-row>
        <v-spacer></v-spacer>
        <BaseButton icon_type="add_new" :btn_text="$t('add_new')" @onclick="$refs.grdTaskType.addRow()" />
        <BaseButton icon_type="delete" :btn_text="$t('delete')" @onclick="$refs.grdTaskType.deleteRows()" />

        <BaseButton icon_type="save" :btn_text="$t('save')" @onclick="$refs.grdTaskType.saveData()" />
      </v-row>
      <DataGridView
        ref="grdTaskType"
        :header="[
          {
            dataField: 'ORD',
            caption: $t('ORD'),
          },
          {
            dataField: 'DEF_YN',
            caption: $t('DEFAULT'),
            dataType: 'checkbox',
          },
          {
            dataField: 'CODE',
            caption: $t('CODE'),
          },
          {
            dataField: 'CODE_NM',
            caption: $t('CODE_NM'),
          },
          {
            dataField: 'NUM_VALUE1',
            caption: $t('NUM01'),
          },
          {
            dataField: 'NUM_VALUE2',
            caption: $t('NUM02'),
          },
          {
            dataField: 'NUM_VALUE3',
            caption: $t('NUM03'),
          },

          {
            dataField: 'CHA_VALUE1',
            caption: $t('VAR01'),
          },
          {
            dataField: 'CHA_VALUE2',
            caption: $t('VAR02'),
          },
          {
            dataField: 'CHA_VALUE3',
            caption: $t('VAR03'),
          },
          {
            dataField: 'USE',
            caption: $t('USE'),
            dataType: 'checkbox',
          },
          {
            dataField: 'DESCRIPTION',
            caption: $t('DESCRIPTION'),
          },

          {
            dataField: 'PK',
            caption: $t('PK'),
            visible: false,
          },
          {
            dataField: 'TLG_LG_CODE_GROUP_PK',
            caption: $t('PK'),
            visible: false,
          },
        ]"
        sel_procedure="LG_SEL_96110030"
        :filter_paras="[173]"
        upd_procedure="LG_UPD_96110030"
        :update_paras="[
          'PK',
          'TLG_LG_CODE_GROUP_PK',
          'ORD',
          'DEF_YN',
          'CODE',
          'CODE_NM',
          'NUM_VALUE1',
          'NUM_VALUE2',
          'NUM_VALUE3',
          'CHA_VALUE1',
          'CHA_VALUE2',
          'CHA_VALUE3',
          'USE',
          'DESCRIPTION',
        ]"
        :default_value="{
          TLG_LG_CODE_GROUP_PK: 173,
        }"
        @setDataSource="setDataSourceTaskType"
        @is_process="isProcessing = $event"
      />
    </BaseTab>
  </BaseTabs>
</template>

<script>
import DefaultLayout from "@/components/control/DefaultLayout";
import Col16Layout from "@/components/control/Col16Layout";
import Col26Layout from "@/components/control/Col26Layout";
import Col36Layout from "@/components/control/Col36Layout";
import AlertDialog from "@/components/dialog/AlertDialog";
import ConfirmDialog from "@/components/dialog/ConfirmDialog";
import BaseTabs from "@/components/control/BaseTabs";
import BaseTab from "@/components/control/BaseTab";
import Modal from "@/components/control/Modal";

export default {
  layout: "default",
  middleware: "user",
  components: {
    DefaultLayout,
    Col16Layout,
    Col26Layout,
    Col36Layout,
    AlertDialog,
    ConfirmDialog,
    BaseTabs,
    BaseTab,
    Modal,
    DynamicDialog: () => import("@/components/dialog/DynamicDialog"),
  },

  data: () => ({
    fProcess: "",
    fProType: "",

    fTaskType: "",
    fTasKEntry: "",

    process_pk: "",
    process_id: "",
    process_name: "",

    processNameModal: "",

    lstProType: [],
    lstTaskType: [],

    dynamicHeader: [],
    codeLabel: "",
    nameLabel: "",
    listLabel: "",
    listData: [],
    dialogTitle: "",
    procedure: "",
    multiSelectMode: true,
    moreParas: null,
    dialogKey: -1,
    multiSelectMode: false,
    autoSearch: true,
  }),

  computed: {
    user() {
      return this.$store.getters["auth/user"];
    },
  },

  mounted() {
    this.loadItemGroup();
    this.loadDataInfo();
  },

  methods: {
    loadDataInfo() {
      this.$refs.grdProType.loadData();
      this.$refs.grdTaskType.loadData();
    },

    setDataSource() {
      this.lstProType = this.$refs.grdProType.getDataSource();
    },
    setDataSourceTaskType() {
      this.lstTaskType = this.$refs.grdTaskType.getDataSource();
    },

    masterCellDblClickData(data) {
      //console.log(data);
      try {
        this.process_pk = data.PK;
        this.process_id = data.PROCESS_ID;
        this.process_name = data.PROCESS_NAME;
      } catch (err) {}

      this.$refs.grdProMapping.loadData();
      this.$refs.grdProCons.loadData();
    },
    taskEntryModalShow() {
      if (this.process_id) {
        this.$refs.taskEntryModal.show();

        this.$nextTick(() => {});
      }
    },

    async loadItemGroup() {
      // this.listData = [];
      this.isProcessing = true;
      let param = [""];

      const dso = {
        type: "list",
        selpro: "LG_SEL_96110030_ITEMGRP",
        para: param,
      };
      this.listData = await this._dsoCall(dso, "select", false);

      //this.$refs.grdTaskEntry2.loadData();

      this.isProcessing = false;
    },
    taskEntryModalClose(val) {
      if (val === true) {
        var self = this;
        this.$refs.grdTaskEntry2.getSelectRowsData().forEach((e) => {
          const idx = self.$refs.grdProMapping
            .getDataSource()
            .findIndex((x) => x["MA_TASK_ID"] == e["MA_TASK_ID"]);
          if (idx < 0) {
            self.$refs.grdProMapping.addRowStruct({
              SEQ: self.$refs.grdProMapping.getDataSource().length + 1,
              MA_TASK_TYPE: e["MA_TASK_TYPE"],
              MA_TASK_ID: e["MA_TASK_ID"],
              MA_TASK_NAME: e["MA_TASK_NAME"],
              TLG_MA_PROCESS_PK: self.process_pk,
            });
          } else {
            // console.log(e);
          }
        });
      }
    },
    masterSave() {
      this.$refs.grdProInfo.saveData();

      this.$refs.grdProMapping.setValueColumnIfNull(
        "TLG_MA_TASK_PK",
        this.process_pk
      );
      this.$refs.grdProCons.setValueColumnIfNull(
        "TLG_MA_TASK_PK",
        this.process_pk
      );
      this.$refs.grdProMapping.saveData();
      this.$refs.grdProCons.saveData();
    },

    linkFunction() {
      if (this.process_id) {
        this.dynamicHeader = [
          {
            dataField: "CODE",
            caption: this.$t("code", "common"),
          },
          {
            dataField: "NAME",
            caption: this.$t("name", "common"),
          },
        ];

        this.dialogTitle = this.$t("item");
        this.codeLabel = this.$t("item_code");
        this.nameLabel = "";
        this.listLabel = this.$t("item_group");
        this.procedure = "lg_sel_96110030_item";
        this.moreParas = [null, null];
        this.autoSearch = true;
        this.dialogKey = -1;
        this.multiSelectMode = false;
        this.$refs.refDynamicDialog.dialogIsShow = true;
      }
    },
    callBackDynamicDialog(val) {
      console.log(val);
      this.$refs.grdProCons.addRowStruct({
        TLG_IT_ITEM_PK: val.PK,
        ITEM_CODE: val.CODE,
        ITEM_NAME: val.NAME,
      });
    },
    MasterSelectPk(pk) {
      if (pk != this.selectpk) {
        if (this.isProcessing == true) {
          return;
        }
        this.selectpk = pk;
      }
    },
  },
};
</script>

<style>
</style>