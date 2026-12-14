window.__answerXml = `<xml xmlns="https://developers.google.com/blockly/xml" platform="blockly">
  <variables>
    <variable id="var_1">天數</variable>
    <variable id="var_2">餘數</variable>
  </variables>
  <block type="javascript_data_input_scratch" id="blk_input1" x="30" y="30">
    <value name="TEXT">
      <shadow type="text_noquotes" id="shd2">
        <field name="TEXT"></field>
      </shadow>
    </value>
    <next>
      <block type="variables_set_local" id="blk_set4">
        <field name="VAR" id="var_1">天數</field>
        <value name="VALUE">
          <block type="javascript_data_input_get_scratch" id="blk_answer3"></block>
        </value>
        <next>
          <block type="variables_set_local" id="blk_set5">
            <field name="VAR" id="var_2">餘數</field>
            <value name="VALUE">
              <block type="math_modulo" id="blk_mod6">
                <value name="DIVIDEND">
                  <shadow type="math_number" id="shd7">
                    <field name="NUM">0</field>
                  </shadow>
                  <block type="math_arithmetic" id="blk_arith8">
                    <field name="OP">MINUS</field>
                    <value name="A">
                      <shadow type="math_number" id="shd9">
                        <field name="NUM">0</field>
                      </shadow>
                      <block type="variables_get" id="blk_get10">
                        <field name="VAR" id="var_1">天數</field>
                      </block>
                    </value>
                    <value name="B">
                      <shadow type="math_number" id="shd11">
                        <field name="NUM">1</field>
                      </shadow>
                    </value>
                  </block>
                </value>
                <value name="DIVISOR">
                  <shadow type="math_number" id="shd12">
                    <field name="NUM">4</field>
                  </shadow>
                </value>
              </block>
            </value>
            <next>
              <block type="controls_if" id="blk_if13">
                <mutation elseif="2" else="1"></mutation>
                <value name="IF0">
                  <block type="logic_compare" id="blk_cmp14">
                    <field name="OP">EQ</field>
                    <value name="A">
                      <block type="variables_get" id="blk_get15">
                        <field name="VAR" id="var_2">餘數</field>
                      </block>
                    </value>
                    <value name="B">
                      <block type="math_number" id="blk_num16">
                        <field name="NUM">0</field>
                      </block>
                    </value>
                  </block>
                </value>
                <statement name="DO0">
                  <block type="javascript_data_output" id="blk_output17">
                    <value name="TEXT">
                      <shadow type="text" id="shd18">
                        <field name="TEXT"></field>
                      </shadow>
                      <block type="text" id="blk_text19">
                        <field name="TEXT">蘋果</field>
                      </block>
                    </value>
                  </block>
                </statement>
                <value name="IF1">
                  <block type="logic_compare" id="blk_cmp20">
                    <field name="OP">EQ</field>
                    <value name="A">
                      <block type="variables_get" id="blk_get21">
                        <field name="VAR" id="var_2">餘數</field>
                      </block>
                    </value>
                    <value name="B">
                      <block type="math_number" id="blk_num22">
                        <field name="NUM">1</field>
                      </block>
                    </value>
                  </block>
                </value>
                <statement name="DO1">
                  <block type="javascript_data_output" id="blk_output23">
                    <value name="TEXT">
                      <shadow type="text" id="shd24">
                        <field name="TEXT"></field>
                      </shadow>
                      <block type="text" id="blk_text25">
                        <field name="TEXT">香蕉</field>
                      </block>
                    </value>
                  </block>
                </statement>
                <value name="IF2">
                  <block type="logic_compare" id="blk_cmp26">
                    <field name="OP">EQ</field>
                    <value name="A">
                      <block type="variables_get" id="blk_get27">
                        <field name="VAR" id="var_2">餘數</field>
                      </block>
                    </value>
                    <value name="B">
                      <block type="math_number" id="blk_num28">
                        <field name="NUM">2</field>
                      </block>
                    </value>
                  </block>
                </value>
                <statement name="DO2">
                  <block type="javascript_data_output" id="blk_output29">
                    <value name="TEXT">
                      <shadow type="text" id="shd30">
                        <field name="TEXT"></field>
                      </shadow>
                      <block type="text" id="blk_text31">
                        <field name="TEXT">芭樂</field>
                      </block>
                    </value>
                  </block>
                </statement>
                <statement name="ELSE">
                  <block type="javascript_data_output" id="blk_output32">
                    <value name="TEXT">
                      <shadow type="text" id="shd33">
                        <field name="TEXT"></field>
                      </shadow>
                      <block type="text" id="blk_text34">
                        <field name="TEXT">橘子</field>
                      </block>
                    </value>
                  </block>
                </statement>
              </block>
            </next>
          </block>
        </next>
      </block>
    </next>
  </block>
</xml>
`;
